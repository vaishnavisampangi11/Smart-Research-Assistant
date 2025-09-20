import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HistorySidebar from './components/HistorySidebar';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Ask from './pages/Ask';
import History from './pages/History';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Admin from './pages/Admin';

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);
  const authed = !!localStorage.getItem('sra-auth');

  function navigate(to: string) {
    window.history.pushState({}, '', to);
    setRoute(to);
  }
  window.onpopstate = () => setRoute(window.location.pathname);

  if (!authed && route !== '/signup') {
    return <Login onSuccess={() => { window.location.href = '/'; }} />;
  }

  if (!authed && route === '/signup') {
    return <Signup onSuccess={() => { window.location.href = '/'; }} />;
  }

  return (
    <div className="min-h-screen">
      <Navbar onNavigate={navigate} route={route} />
      <div className="container my-4 flex gap-4">
        <HistorySidebar onOpen={(id) => { navigate('/history'); }} />
        <div className="min-w-0 grow">
          {route === '/' && <Dashboard onNavigate={navigate} />}
          {route === '/upload' && <Upload />}
          {route === '/ask' && <Ask />}
          {route === '/history' && <History />}
          {route === '/admin' && <Admin />}
        </div>
      </div>
    </div>
  );
}