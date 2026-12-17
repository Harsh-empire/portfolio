import { NextResponse } from 'next/server';
import { execFile } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const execFileAsync = promisify(execFile);

async function runLocalPython(code: string) {
  const tmpFile = path.join(os.tmpdir(), `portfolio_exec_${Date.now()}_${Math.random().toString(36).slice(2)}.py`);
  await fs.writeFile(tmpFile, code, 'utf8');
  try {
    const { stdout, stderr } = await execFileAsync('python', [tmpFile], { timeout: 5000 });
    return {
      status: stderr && !stdout ? '1' : '0',
      program_output: stdout || '',
      program_error: stderr || '',
    };
  } catch (err: any) {
    return {
      status: '1',
      program_output: err.stdout || '',
      program_error: err.stderr || err.message || 'Python execution failed',
    };
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }
}

export async function POST(req: Request) {
  try {
    const { code, language } = await req.json();

    if (!code || !language) {
      return NextResponse.json({ error: 'Code and language are required' }, { status: 400 });
    }

    // Fast reliable local execution for Python when available
    if (language === 'python') {
      try {
        const localRes = await runLocalPython(code);
        return NextResponse.json(localRes);
      } catch {
        // Fall through to remote Piston/Wandbox if local python isn't installed
      }
    }

    // Primary remote runner: Piston API
    const pistonMap: Record<string, { language: string; version: string }> = {
      python: { language: 'python', version: '3.10.0' },
      c: { language: 'c', version: '10.2.0' },
      cpp: { language: 'c++', version: '10.2.0' },
      java: { language: 'java', version: '15.0.2' },
    };

    const pistonTarget = pistonMap[language];
    if (!pistonTarget) {
      return NextResponse.json({ error: `Language ${language} is not supported on backend.` }, { status: 400 });
    }

    const pistonRes = await fetch('https://emkc.org/api/v2/piston/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: pistonTarget.language,
        version: pistonTarget.version,
        files: [{ content: code }],
      }),
    });

    if (pistonRes.ok) {
      const pData = await pistonRes.json();
      const compileErr = pData.compile?.stderr || '';
      const runErr = pData.run?.stderr || '';
      const runOut = pData.run?.stdout || '';
      const exitCode = pData.compile?.code ? pData.compile.code : (pData.run?.code ?? 0);

      return NextResponse.json({
        status: String(exitCode),
        program_output: runOut,
        compiler_error: compileErr,
        program_error: runErr,
      });
    }

    // Secondary fallback: Wandbox API
    const compilerMap: Record<string, string> = {
      python: 'cpython-3.12.7',
      c: 'gcc-head-c',
      cpp: 'gcc-head',
      java: 'openjdk-jdk-21+35',
    };

    const wandboxRes = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        compiler: compilerMap[language],
        save: false,
      }),
    });

    if (!wandboxRes.ok) {
      throw new Error(`Execution engine error: ${wandboxRes.statusText}`);
    }

    const data = await wandboxRes.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Code execution error:', error);
    return NextResponse.json({ error: error.message || 'Execution failed' }, { status: 500 });
  }
}
