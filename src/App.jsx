import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function getPasswordStrength(password) {
  if (!password) return { label: "", color: "" };
  let score = 0;
  if (password.length >= 12) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*()_+\-=[\]{}|;:,.<>?]/.test(password)) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (score <= 1) return { label: "Weak", color: "bg-red-500" };
  if (score === 2) return { label: "Medium", color: "bg-yellow-500" };
  if (score >= 3) return { label: "Strong", color: "bg-sky-500" };
  return { label: "", color: "" };
}

function getInitialTheme() {
  if (typeof window !== 'undefined' && window.localStorage) {
    const stored = window.localStorage.getItem('theme');
    if (stored) return stored;
    // fallback to system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  }
  return 'light';
}

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);
  const [toastKey, setToastKey] = useState(0); // for re-triggering animation
  const [progress, setProgress] = useState(100);
  const toastTimeout = useRef(null);
  const [theme, setTheme] = useState(getInitialTheme());

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numberAllowed) str += "0123456789";
    if(charAllowed) str += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    for(let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed])

  const copyPasswordToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    passwordRef.current?.select();
    setCopied(true);
    setToastKey(prev => prev + 1); // re-trigger animation
    setProgress(100);
    if (toastTimeout.current) clearTimeout(toastTimeout.current);
    // Animate progress bar
    let start = Date.now();
    const duration = 1500;
    function animate() {
      const elapsed = Date.now() - start;
      setProgress(Math.max(0, 100 - (elapsed / duration) * 100));
      if (elapsed < duration) {
        requestAnimationFrame(animate);
      }
    }
    animate();
    toastTimeout.current = setTimeout(() => setCopied(false), 1500);
  }

  // Dismiss toast with Escape key
  useEffect(() => {
    if (!copied) return;
    const handler = (e) => {
      if (e.key === 'Escape') setCopied(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [copied]);

  useEffect(() => {
    return () => { if (toastTimeout.current) clearTimeout(toastTimeout.current); };
  }, []);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      window.localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      window.localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const strength = getPasswordStrength(password);

  return (
    <div className="w-full max-w-md mx-auto shadow-lg rounded-2xl px-6 py-6 my-12 font-sans relative
      bg-white text-gray-900
      dark:bg-gray-100 dark:text-gray-900">

      <h1 className="text-gray-900 dark:text-gray-900 text-3xl font-bold text-center mb-6 tracking-tight">Password Generator</h1>
      <div className="flex flex-col gap-2 mb-6">
        <div className="flex shadow rounded-lg overflow-hidden">
          <input
            type="text"
            value={password}
            className={`outline-none w-full py-2 px-3 text-lg bg-gray-100 text-gray-900 placeholder-gray-400 transition-all duration-150 dark:bg-gray-200 dark:text-gray-900 ${copied ? 'ring-2 ring-pink-400' : ''}`}
            placeholder="password"
            readOnly
            ref={passwordRef}
            aria-label="Generated password"
          />
          <button
            className={`outline-none bg-pink-500 hover:bg-pink-600 focus:bg-pink-700 text-white px-4 py-2 font-semibold transition-colors duration-150 disabled:opacity-50 dark:bg-pink-600 dark:hover:bg-pink-700 dark:focus:bg-pink-800`}
            disabled={!password}
            aria-label="Copy password to clipboard"
            onClick={copyPasswordToClipboard}
          >Copy</button>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <div className={`h-2 w-24 rounded ${strength.color} transition-all duration-200`}></div>
          <span className="text-xs text-gray-700 dark:text-gray-700">{strength.label}</span>
        </div>
        {copied && (
          <div
            key={toastKey}
            className="fixed left-1/2 bottom-8 z-50 -translate-x-1/2 flex items-center gap-3 bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-600 text-white px-8 py-4 rounded-3xl shadow-2xl backdrop-blur-xl text-lg font-bold animate-fade-in-out transition-all duration-500 ease-out border-2 border-white/40 focus:outline-none focus:ring-4 focus:ring-cyan-300/60 animate-toast-pulse hover:scale-105 cursor-pointer"
            role="status"
            aria-live="assertive"
            tabIndex={0}
            style={{ 
              pointerEvents: 'auto', 
              minWidth: 200,
              background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #3b82f6 100%)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)'
            }}
            onClick={() => setCopied(false)}
          >
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 animate-checkmark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
            </div>
            <span className="text-shadow-sm">Copied!</span>
            <div className="absolute left-0 bottom-0 h-1.5 rounded-b-3xl bg-gradient-to-r from-white/80 to-white/40" style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}></div>
          </div>
        )}
      </div>
      <div className='flex flex-col gap-4 text-sm bg-gray-50 dark:bg-gray-200 rounded-xl p-4 shadow-inner mt-2'>
        <div className='flex items-center gap-x-4'>
          <label htmlFor="length" className="text-gray-900 dark:text-gray-900 font-semibold text-base min-w-fit">Length:</label>
          <input
            id="length"
            type="range"
            min={8}
            max={100}
            value={length}
            className='cursor-pointer w-full h-3 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 appearance-none focus:outline-none focus:ring-4 focus:ring-blue-400/50 transition-all duration-300 shadow-inner'
            style={{
              background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(length - 8) / (100 - 8) * 100}%, #e5e7eb ${(length - 8) / (100 - 8) * 100}%, #e5e7eb 100%)`
            }}
            onChange={(e) => setLength(Number(e.target.value))}
            aria-valuenow={length}
            aria-valuemin={8}
            aria-valuemax={100}
          />
          <span className="length-display text-blue-600 dark:text-blue-600 font-mono text-2xl font-bold min-w-[3rem] text-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-100 dark:to-blue-200 px-3 py-2 rounded-xl border-2 border-blue-200 dark:border-blue-300 shadow-sm hover:shadow-md transition-all duration-200 transform hover:scale-105">{length}</span>
        </div>
        <div className='flex flex-col gap-3 mt-2'>
          <label className='flex items-center gap-x-3 cursor-pointer group'>
            <input
              id="number"
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="peer accent-gray-400 w-5 h-5 rounded-md border-2 border-gray-400 focus:ring-2 focus:ring-gray-300 transition-all duration-150 shadow-sm dark:bg-gray-200"
              aria-checked={numberAllowed}
            />
            <span className="text-gray-900 dark:text-gray-900 font-semibold text-base group-hover:text-gray-600 transition-colors duration-150">Include Numbers</span>
          </label>
          <label className='flex items-center gap-x-3 cursor-pointer group'>
            <input
              id="charInput"
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="peer accent-pink-400 w-5 h-5 rounded-md border-2 border-pink-400 focus:ring-2 focus:ring-pink-300 transition-all duration-150 shadow-sm dark:bg-gray-200"
              aria-checked={charAllowed}
            />
            <span className="text-pink-700 dark:text-pink-700 font-semibold text-base group-hover:text-pink-600 transition-colors duration-150">Include Symbols</span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default App
