import { useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Sparkles, X } from 'lucide-react';
import { useAuth } from './useAuth';
import './auth.css';
const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export default function AuthModal() {
  const { authOpen, authMode, closeAuth, setSession, openAuth } = useAuth();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const [forgot, setForgot] = useState(false);
  async function submit(event: FormEvent) { event.preventDefault(); setError(''); setBusy(true); try {
    const response = await fetch(`${API}/auth/${authMode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(authMode === 'register' ? { name, email, password } : { email, password })
    });
    let result: any = {};
    // Some endpoints (e.g., returning 204 No Content) may not send JSON.
    const contentType = response.headers.get('Content-Type') || '';
    if (contentType.includes('application/json')) {
      result = await response.json();
    }
    if (!response.ok) {
      // If the server sent a JSON error message, use it; otherwise fallback.
      throw new Error(result.message || 'Unable to continue.');
    }
    // If the response contained user data, store the session; otherwise just close the modal.
    if (result.user && result.token) {
      setSession(result.user, result.token);
    } else {
      // Assume successful auth without payload (e.g., 204). Close the modal.
      closeAuth();
    }
  } catch (e) { setError(e instanceof TypeError ? 'Cannot reach the Glamora API. Start the backend with npm run server, then try again.' : e instanceof Error ? e.message : 'Unable to connect. Check that the backend is running.'); } finally { setBusy(false); } }
  return <AnimatePresence>{authOpen && <motion.div className="auth-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) closeAuth(); }}>
    <motion.section className="auth-card" initial={{ y: 24, scale: .97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 18, opacity: 0 }} role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="auth-close" onClick={closeAuth} aria-label="Close"><X size={20}/></button><div className="auth-mark"><Sparkles size={24}/></div>
      <p className="auth-kicker">YOUR GLAMORA WORLD</p><h2 id="auth-title">{forgot ? 'Forgot your password?' : authMode === 'register' ? 'Create your account' : 'Welcome back'}</h2><p className="auth-subtitle">{forgot ? 'Password recovery needs an email delivery service configured by the site owner. Please contact Glamora support to reset your account.' : authMode === 'register' ? 'Join Glamora to save your characters and magical makeovers.' : 'Sign in and continue creating your signature looks.'}</p>
      {!forgot && <form onSubmit={submit}>{authMode === 'register' && <label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" autoComplete="name" required minLength={2}/></label>}
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></label>
        <label>Password<div className="password-wrap"><input type={showPassword ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete={authMode === 'register' ? 'new-password' : 'current-password'} minLength={8} required/><button type="button" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>
        {error && <p className="auth-error" role="alert">{error}</p>}<button className="auth-submit" disabled={busy}>{busy ? 'Please wait…' : authMode === 'register' ? 'Create account' : 'Sign in'} <Sparkles size={17}/></button>
      </form>} {!forgot && authMode === 'login' && <button type="button" className="auth-forgot" onClick={() => setForgot(true)}>Forgot password?</button>} {forgot && <button type="button" className="auth-submit" onClick={() => setForgot(false)}>Back to sign in</button>} {!forgot && <p className="auth-switch">{authMode === 'register' ? 'Already have an account?' : 'New to Glamora?'} <button onClick={()=>{setPassword('');setError('');openAuth(authMode === 'register' ? 'login' : 'register');}}>{authMode === 'register' ? 'Sign in' : 'Create account'}</button></p>}
      <p className="auth-privacy">Your account details are stored securely. Never share your password.</p>
    </motion.section>
  </motion.div>}</AnimatePresence>;
}
