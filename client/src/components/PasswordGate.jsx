import React, { useState } from 'react';

const PASSWORD = 'PortfolioProtection2007';

function PasswordGate({ children }) {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem('site-unlocked') === 'true'
  );
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  if (unlocked) return children;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === PASSWORD) {
      sessionStorage.setItem('site-unlocked', 'true');
      setUnlocked(true);
    } else {
      setError(true);
      setInput('');
      setTimeout(() => setError(false), 1500);
    }
  };

  return (
    <div className="password-gate">
      <form className="password-form" onSubmit={handleSubmit}>
        <span className="password-label">ACCESS</span>
        <input
          className="password-input"
          type="password"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="••••••••"
          autoFocus
          autoComplete="off"
        />
        {error && <span className="password-error">WRONG</span>}
      </form>
    </div>
  );
}

export default PasswordGate;   