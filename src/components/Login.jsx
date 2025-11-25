import React, { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!email || !pwd) return alert('Enter email & password');
    sessionStorage.setItem('user', JSON.stringify({ email }));
    window.location.reload();
  };

  return (
    <div className="min-h-screen login-bg px-4 py-10 flex items-center justify-center">
      <div className="glass-panel w-full max-w-md">
        <div className="text-center space-y-2">
          <p className="pill-badge inline-block">Welcome back</p>
          <h1 className="text-3xl font-poppins font-bold text-slate-900">Task Manager</h1>
          <p className="text-sm text-slate-500">
            Bring structure to your day with a refreshed, elegant workspace.
          </p>
        </div>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label className="form-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label className="form-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter password"
              value={pwd}
              onChange={e => setPwd(e.target.value)}
              className="input-field"
            />
          </div>

          <button type="submit" className="btn-primary w-full">Enter workspace</button>
        </form>
      </div>
    </div>
  );
}
