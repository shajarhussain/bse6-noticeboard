import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import Auth from './components/Auth';
import NoticeBoard from './components/NoticeBoard';
import './App.css';

export default function App() {
  const [session, setSession] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    async function getInitialSession() {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      setCheckingSession(false);
    }

    getInitialSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, currentSession) => {
        setSession(currentSession);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleSignOut() {
    await supabase.auth.signOut();
  }

  if (checkingSession) {
    return <p className="loading-page">Checking session...</p>;
  }

  return (
    <div className="app">
      <header className="site-header">
        <div>
          <h1>Campus Notice Board</h1>
          <p>Bahria University — Cloud Computing Lab 10A</p>
        </div>

        <div className="user-box">
          {session ? (
            <>
              <span>Signed in as {session.user.email}</span>
              <button onClick={handleSignOut}>Sign Out</button>
            </>
          ) : (
            <span>Viewing as public visitor</span>
          )}
        </div>
      </header>

      {!session && <Auth />}

      <NoticeBoard session={session} />
    </div>
  );
}