import { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Auth() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleAuth(e) {
    e.preventDefault();

    if (!email || !password) {
      alert('Please enter email and password.');
      return;
    }

    let result;

    if (isSignup) {
      result = await supabase.auth.signUp({
        email,
        password,
      });
    } else {
      result = await supabase.auth.signInWithPassword({
        email,
        password,
      });
    }

    if (result.error) {
      alert(result.error.message);
    } else {
      alert(isSignup ? 'Account created successfully.' : 'Signed in successfully.');
      setEmail('');
      setPassword('');
    }
  }

  return (
    <div className="auth-card">
      <h2>{isSignup ? 'Create Account' : 'Sign In'}</h2>

      <form onSubmit={handleAuth}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password, minimum 6 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          {isSignup ? 'Sign Up' : 'Sign In'}
        </button>
      </form>

      <p>
        {isSignup ? 'Already have an account?' : 'No account yet?'}{' '}
        <button className="link-btn" onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? 'Sign in' : 'Create one'}
        </button>
      </p>
    </div>
  );
}