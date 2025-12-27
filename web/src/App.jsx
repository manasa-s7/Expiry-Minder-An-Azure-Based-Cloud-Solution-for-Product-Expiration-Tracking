import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Upload from './pages/Upload';
import Dashboard from './pages/Dashboard';
import './styles.css';

export default function App(){
  const loggedIn = !!localStorage.getItem('expiry_user');
  const user = localStorage.getItem('expiry_user') || '';
  function logout(){
    localStorage.removeItem('expiry_user');
    window.location.href = '/';
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">
          <div className="logo">EM</div>
          <div>
            <h1>Expiry Minder</h1>
            <div style={{fontSize:12, color:'var(--muted)'}}>Keep track of documents & renewals</div>
          </div>
        </div>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/upload">Upload</Link>
        </nav>

        <div className="user">
          {loggedIn ? (
            <>
              <div className="badge">{user}</div>
              <button className="btn-primary" onClick={logout}>Sign out</button>
            </>
          ): (
            <Link to="/login" className="btn-primary">Sign in</Link>
          )}
        </div>
      </header>

      <main className="container">
        <div className="main-grid">
          <div>
            <Routes>
              <Route path="/" element={ loggedIn ? <Dashboard/> : <Login/> } />
              <Route path="/upload" element={ loggedIn ? <Upload/> : <Login/> } />
              <Route path="/login" element={<Login/>} />
            </Routes>
          </div>
          <aside className="card">
            <h3>Quick actions</h3>
            <p className="muted">Upload a document to detect expiry. Confirm or renew items from your dashboard.</p>
            <div style={{marginTop:12}}>
              <Link to="/upload" className="btn-primary" style={{display:'inline-block'}}>Upload document</Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
