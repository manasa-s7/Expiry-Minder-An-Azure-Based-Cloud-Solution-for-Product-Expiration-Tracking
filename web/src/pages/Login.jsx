import React, { useState } from 'react';

export default function Login(){
  const [value, setValue] = useState('');

  function submit(e){
    e.preventDefault();
    if(!value) return;
    localStorage.setItem('expiry_user', value);
    window.location.href = '/';
  }

  return (
    <div className="login-page">
      <div className="login-card card">
        <h2>Welcome back</h2>
        <p className="muted">Sign in using your email or phone number to continue to Expiry Minder.</p>
        <form onSubmit={submit}>
          <input value={value} onChange={e=>setValue(e.target.value)} placeholder="you@example.com or +123456789" />
          <button type="submit" className="btn-primary">Continue</button>
        </form>
        <p className="note" style={{marginTop:12}}>Powered by Azure—secure storage and smart alerts.</p>
      </div>
    </div>
  );
}
