import { useState } from 'react';
import type { FormEvent } from 'react';

const VALID_USERNAME = 'admin';
const VALID_PASSWORD = 'admin123';

interface LoginPageProps {
  onLogin: (username: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      sessionStorage.setItem('mm_user', username);
      onLogin(username);
    } else {
      setError('Invalid username or password.');
    }
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="login-logo">Micromart</h1>
        <p className="login-subtitle">Sign in to continue</p>

        {error && (
          <p className="login-error" role="alert">{error}</p>
        )}

        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
        </div>

        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className="login-btn">Sign In</button>

        <p className="login-hint">
          Hint: <code>admin</code> / <code>admin123</code>
        </p>
      </form>
    </div>
  );
}
