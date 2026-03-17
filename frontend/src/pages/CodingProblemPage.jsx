import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import Editor from '@monaco-editor/react';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { FiPlay, FiCheck, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';

export default function CodingProblemPage() {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState('javascript');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [pyodideReady, setPyodideReady] = useState(false);
  const [activeTab, setActiveTab] = useState('problem'); // 'problem' | 'testcases'
  const pyodideRef = useRef(null);

  useEffect(() => {
    api.get(`/coding/${id}`).then(res => {
      setProblem(res.data.data);
      setCode(res.data.data.starterCodeJs);
    }).catch(() => toast.error('Failed to load problem')).finally(() => setLoading(false));

    // Load saved code
    api.get(`/progress/coding-attempt/${id}`).then(res => {
      if (res.data.data) {
        setCode(res.data.data.code);
        setLang(res.data.data.language);
      }
    }).catch(() => {});
  }, [id]);

  // Load Pyodide lazily when user picks Python
  useEffect(() => {
    if (lang === 'python' && !pyodideRef.current && !pyodideReady) {
      const script = document.createElement('script');
      script.src = PYODIDE_CDN;
      script.onload = async () => {
        try {
          // eslint-disable-next-line no-undef
          const pyodide = await loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/' });
          pyodideRef.current = pyodide;
          setPyodideReady(true);
          toast.success('Python (Pyodide) ready!');
        } catch {
          toast.error('Failed to load Pyodide');
        }
      };
      document.head.appendChild(script);
    }
  }, [lang]);

  const handleLangChange = (newLang) => {
    setLang(newLang);
    if (problem) {
      setCode(newLang === 'javascript' ? problem.starterCodeJs : problem.starterCodePy);
    }
    setOutput('');
  };

  const runCode = async () => {
    if (!problem) return;
    setRunning(true);
    setOutput('');

    const input = problem.sampleInput || '';
    let isPassed = false;

    try {
      if (lang === 'javascript') {
        // Sandboxed JS execution using Function constructor + readline mock
        const lines = input.split('\n');
        let lineIdx = 0;
        const readlineImpl = () => lines[lineIdx++] || '';

        let captured = '';
        const consoleLogImpl = (...args) => { captured += args.join(' ') + '\n'; };

        try {
          // eslint-disable-next-line no-new-func
          const fn = new Function('readline', 'console', code);
          fn(readlineImpl, { log: consoleLogImpl });
          const outStr = captured.trim() || '(no output)';
          setOutput(outStr);
          isPassed = outStr === problem?.sampleOutput?.trim();
        } catch (err) {
          setOutput('❌ Runtime Error:\n' + err.message);
        }

      } else if (lang === 'python') {
        if (!pyodideRef.current) {
          setOutput('⏳ Python engine is still loading, please wait...');
          return;
        }
        try {
          // Redirect Python stdout
          pyodideRef.current.globals.set('_input_lines', input.split('\n'));
          pyodideRef.current.globals.set('_input_idx', 0);

          const setupCode = `
import sys
from io import StringIO
import builtins

_orig_input = builtins.input
_input_lines_py = _input_lines
_input_idx_py = [0]

def _mock_input(prompt=''):
    idx = _input_idx_py[0]
    _input_idx_py[0] += 1
    if idx < len(_input_lines_py):
        return _input_lines_py[idx]
    return ''

builtins.input = _mock_input
sys.stdout = StringIO()
`;
          await pyodideRef.current.runPythonAsync(setupCode);
          await pyodideRef.current.runPythonAsync(code);
          const result = await pyodideRef.current.runPythonAsync('sys.stdout.getvalue()');
          await pyodideRef.current.runPythonAsync('sys.stdout = sys.__stdout__; builtins.input = _orig_input');
          const outStr = String(result).trim() || '(no output)';
          setOutput(outStr);
          isPassed = outStr === problem?.sampleOutput?.trim();
        } catch (err) {
          setOutput('❌ Python Error:\n' + String(err));
        }
      }

      // Save attempt
      await api.post('/progress/coding-attempt', {
        problemId: id, language: lang, code, passed: isPassed,
      }).catch(() => {});

    } finally {
      setRunning(false);
    }
  };

  const checkOutput = () => {
    const expected = problem?.sampleOutput?.trim();
    return output.trim() === expected;
  };

  if (loading) return (
    <AppLayout>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <div className="spinner"></div>
      </div>
    </AppLayout>
  );

  if (!problem) return <AppLayout><div className="page"><p>Problem not found.</p></div></AppLayout>;

  return (
    <AppLayout>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: 'calc(100vh - 0px)', overflow: 'hidden' }}>
        {/* Left: Problem */}
        <div style={{ overflowY: 'auto', padding: 24, borderRight: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            <span className={`badge ${problem.difficulty === 'Easy' ? 'badge-easy' : problem.difficulty === 'Hard' ? 'badge-hard' : 'badge-medium'}`}>
              {problem.difficulty}
            </span>
            {problem.company !== 'General' && <span className="badge badge-warning">{problem.company}</span>}
            {problem.branch !== 'General' && <span className="badge badge-primary">{problem.branch}</span>}
            {problem.topic && <span className="badge" style={{ background: 'var(--dark-3)', color: 'var(--text-muted)' }}>{problem.topic}</span>}
          </div>

          <h2 style={{ marginBottom: 20 }}>{problem.title}</h2>

          <div className="tabs" style={{ marginBottom: 20 }}>
            <button className={`tab ${activeTab === 'problem' ? 'active' : ''}`} id="tab-problem"
              onClick={() => setActiveTab('problem')}>Problem</button>
            <button className={`tab ${activeTab === 'testcases' ? 'active' : ''}`} id="tab-testcases"
              onClick={() => setActiveTab('testcases')}>Test Cases</button>
          </div>

          {activeTab === 'problem' && (
            <>
              <div style={{ marginBottom: 20 }}>
                <h4 style={{ marginBottom: 10, color: 'var(--text)' }}>Problem Statement</h4>
                <p style={{ color: 'var(--text)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{problem.description}</p>
              </div>
              {problem.inputFormat && (
                <div style={{ marginBottom: 16 }}>
                  <h4 style={{ marginBottom: 8, color: 'var(--text)' }}>Input Format</h4>
                  <p style={{ whiteSpace: 'pre-line' }}>{problem.inputFormat}</p>
                </div>
              )}
              {problem.outputFormat && (
                <div style={{ marginBottom: 16 }}>
                  <h4 style={{ marginBottom: 8, color: 'var(--text)' }}>Output Format</h4>
                  <p style={{ whiteSpace: 'pre-line' }}>{problem.outputFormat}</p>
                </div>
              )}
              {problem.constraints && (
                <div style={{ marginBottom: 16 }}>
                  <h4 style={{ marginBottom: 8, color: 'var(--text)' }}>Constraints</h4>
                  <code style={{ display: 'block', padding: 12, background: 'var(--dark-3)', borderRadius: 8, whiteSpace: 'pre-line', fontSize: '0.85rem' }}>
                    {problem.constraints}
                  </code>
                </div>
              )}
              {problem.sampleInput && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
                  <div>
                    <h4 style={{ marginBottom: 8, color: 'var(--text)' }}>Sample Input</h4>
                    <pre style={{ background: 'var(--dark-3)', padding: 12, borderRadius: 8, fontSize: '0.85rem', overflowX: 'auto', color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}>
                      {problem.sampleInput}
                    </pre>
                  </div>
                  <div>
                    <h4 style={{ marginBottom: 8, color: 'var(--text)' }}>Expected Output</h4>
                    <pre style={{ background: 'var(--dark-3)', padding: 12, borderRadius: 8, fontSize: '0.85rem', overflowX: 'auto', color: '#10b981', fontFamily: 'JetBrains Mono, monospace' }}>
                      {problem.sampleOutput}
                    </pre>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'testcases' && (
            <div>
              <h4 style={{ marginBottom: 14 }}>Visible Test Cases</h4>
              {(problem.testCases || []).map((tc, i) => (
                <div key={i} className="card card-sm" style={{ marginBottom: 12 }}>
                  <div style={{ fontWeight: 600, marginBottom: 8, fontSize: '0.85rem' }}>Test Case {i + 1}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>INPUT</div>
                      <pre style={{ background: 'var(--dark-3)', padding: 8, borderRadius: 6, fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--text)', margin: 0 }}>
                        {tc.input || '(no input)'}
                      </pre>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>EXPECTED OUTPUT</div>
                      <pre style={{ background: 'var(--dark-3)', padding: 8, borderRadius: 6, fontSize: '0.8rem', fontFamily: 'monospace', color: '#10b981', margin: 0 }}>
                        {tc.expectedOutput}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Editor */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Editor Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 16px', background: 'var(--dark-2)', borderBottom: '1px solid var(--glass-border)',
          }}>
            <div className="tabs">
              <button className={`tab ${lang === 'javascript' ? 'active' : ''}`} id="lang-js"
                onClick={() => handleLangChange('javascript')}>JavaScript</button>
              <button className={`tab ${lang === 'python' ? 'active' : ''}`} id="lang-py"
                onClick={() => handleLangChange('python')}>
                Python {lang === 'python' && !pyodideReady && <span style={{ fontSize: '0.7rem', marginLeft: 4 }}>⏳</span>}
              </button>
            </div>
            <button className="btn btn-primary btn-sm" onClick={runCode} disabled={running} id="run-code">
              <FiPlay />{running ? 'Running...' : 'Run Code'}
            </button>
          </div>

          {/* Monaco Editor */}
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <Editor
              height="100%"
              language={lang === 'python' ? 'python' : 'javascript'}
              value={code}
              onChange={val => setCode(val || '')}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: 'JetBrains Mono, monospace',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbers: 'on',
                folding: true,
                automaticLayout: true,
                tabSize: lang === 'python' ? 4 : 2,
              }}
            />
          </div>

          {/* Output Panel */}
          <div style={{ height: 200, borderTop: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
            <div style={{
              padding: '8px 16px', background: 'var(--dark-2)',
              display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid var(--dark-3)',
            }}>
              <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>Output</span>
              {output && problem.sampleOutput && (
                <span className={`badge ${checkOutput() ? 'badge-success' : 'badge-danger'}`}>
                  {checkOutput() ? <><FiCheck /> Sample Passed</> : '✗ Sample Failed'}
                </span>
              )}
            </div>
            <pre style={{
              flex: 1, overflowY: 'auto', padding: '12px 16px',
              fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem',
              color: output.startsWith('❌') ? 'var(--danger)' : 'var(--success)',
              margin: 0, background: 'var(--dark)',
            }}>
              {output || (running ? '⏳ Executing...' : '▶ Click "Run Code" to execute your solution')}
            </pre>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
