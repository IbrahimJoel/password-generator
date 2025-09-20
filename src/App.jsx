import { useState, useCallback, useEffect, useRef } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function getPasswordStrength(password) {
  if (!password) return { label: "", color: "", textColor: "" };
  let score = 0;
  if (password.length >= 12) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*()_+\-=[\]{}|;:,.<>?]/.test(password)) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (score <= 1) return { label: "Weak", color: "bg-red-100", textColor: "text-red-600" };
  if (score === 2) return { label: "Medium", color: "bg-sky-100", textColor: "text-sky-600" };
  if (score >= 3) return { label: "Strong", color: "bg-sky-200", textColor: "text-sky-700" };
  return { label: "", color: "", textColor: "" };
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

  const generateNewPassword = () => {
    passwordGenerator();
  }

  const copyPasswordToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    passwordRef.current?.select();
    toast.success('Password copied to clipboard!', {
      duration: 2000,
      position: 'top-center',
      style: {
        background: '#fff',
        color: '#059669',
        border: '1px solid #10b981',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        fontSize: '14px',
        fontWeight: '500',
      },
      icon: '✅',
    });
  }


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
    <div className="min-h-screen bg-sky-50 flex items-center justify-center p-2">
      <div className="w-full max-w-sm mx-auto">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-sky-600 px-4 py-3 text-center">
            <h1 className="text-white text-lg font-bold">Password Generator</h1>
          </div>

          {/* Main Content */}
          <div className="p-4">
            {/* Password Display */}
            <div className="mb-4">
              <div className="flex shadow-sm rounded-lg overflow-hidden border border-gray-200">
                <input
                  type="text"
                  value={password}
                  className="outline-none w-full py-2 px-3 text-sm bg-gray-50 text-gray-800 placeholder-gray-400 font-mono"
                  placeholder="Password will appear here..."
                  readOnly
                  ref={passwordRef}
                  aria-label="Generated password"
                />
                <button
                  className="outline-none bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-xs"
                  disabled={!password}
                  aria-label="Copy password to clipboard"
                  onClick={copyPasswordToClipboard}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </button>
              </div>
              
              {/* Generate Button */}
              <div className="mt-2">
                <button
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white py-2 px-3 rounded-lg font-semibold text-xs flex items-center justify-center gap-2"
                  onClick={generateNewPassword}
                  aria-label="Generate new password"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Generate New Password
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${strength.color}`} 
                       style={{ width: strength.label === 'Weak' ? '33%' : strength.label === 'Medium' ? '66%' : '100%' }}>
                  </div>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${strength.textColor} ${strength.color}`}>
                  {strength.label}
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-3">
              {/* Length Slider */}
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="length" className="text-gray-700 font-semibold text-xs">
                    Length
                  </label>
                  <span className="bg-sky-100 text-sky-700 font-bold text-lg px-2 py-1 rounded-lg border border-sky-200">
                    {length}
                  </span>
                </div>
                <input
                  id="length"
                  type="range"
                  min={8}
                  max={100}
                  value={length}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ${(length - 8) / (100 - 8) * 100}%, #e5e7eb ${(length - 8) / (100 - 8) * 100}%, #e5e7eb 100%)`
                  }}
                  onChange={(e) => setLength(Number(e.target.value))}
                  aria-valuenow={length}
                  aria-valuemin={8}
                  aria-valuemax={100}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>8</span>
                  <span>100</span>
                </div>
              </div>

              {/* Options */}
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <h3 className="text-gray-700 font-semibold text-xs mb-2">
                  Options
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <div className="relative">
                      <input
                        id="number"
                        type="checkbox"
                        checked={numberAllowed}
                        onChange={() => setNumberAllowed((prev) => !prev)}
                        className="sr-only"
                        aria-checked={numberAllowed}
                      />
                      <div className={`w-4 h-4 rounded border-2 ${
                        numberAllowed 
                          ? 'bg-sky-600 border-sky-600' 
                          : 'bg-white border-gray-300'
                      }`}>
                        {numberAllowed && (
                          <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className="text-gray-700 font-medium text-xs">Numbers (0-9)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <div className="relative">
                      <input
                        id="charInput"
                        type="checkbox"
                        checked={charAllowed}
                        onChange={() => setCharAllowed((prev) => !prev)}
                        className="sr-only"
                        aria-checked={charAllowed}
                      />
                      <div className={`w-4 h-4 rounded border-2 ${
                        charAllowed 
                          ? 'bg-sky-600 border-sky-600' 
                          : 'bg-white border-gray-300'
                      }`}>
                        {charAllowed && (
                          <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className="text-gray-700 font-medium text-xs">Symbols (!@#$%^&*)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Toast Container */}
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 2000,
          style: {
            background: '#0ea5e9',
            color: '#fff',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '500',
          },
        }}
      />
    </div>
  )
}

export default App
