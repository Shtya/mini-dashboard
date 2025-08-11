import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import { Input } from '../components/atoms/Input';
import { Button } from '../components/atoms/Button';

export default function Login() {
  const navigate = useNavigate();
  const { login, user } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  if (user) navigate('/dashboard', { replace: true });

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      if (email !== 'test@test.com' || password !== 'test-123') {
        toast.error('Invalid credentials. Use test@test.com / test-123', {
          style: {
            borderRadius: '8px',
            background: '#fee2e2',
            color: '#991b1b',
          },
        });
        setLoading(false);
        return;
      }

      login(email);
      toast.success('Login successful! Redirecting...', {
        style: {
          borderRadius: '8px',
          background: '#dcfce7',
          color: '#14532d',
        },
      });

      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 via-white to-blue-100 relative overflow-hidden">

  {/* خلفية زخرفية دائرية */}
  <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
  <div className="absolute bottom-[-60px] right-[-60px] w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>

  <form 
    onSubmit={handleSubmit} 
    className="relative z-10 w-full max-w-md bg-white rounded-3xl p-8 shadow-xl border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:border-gray-200"
    data-aos="fade-up"
    data-aos-offset="200"
  >
    <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Login</h2>

    <Input
      label="Email Address"
      type="email"
      value={email}
      onChange={e => setEmail(e.target.value)}
      placeholder="test@test.com"
    />

    <Input
      label="Password"
      type="password"
      value={password}
      onChange={e => setPassword(e.target.value)}
      placeholder="••••••••"
    />

    <Button type="submit" loading={loading} className="w-full mt-4">
      {loading ? 'Signing In...' : 'Sign In'}
    </Button>

    <p className="mt-6 text-sm text-gray-500 text-center leading-relaxed">
      For testing, use: <br />
      <span className="font-medium text-gray-700">
        Email: test@test.com <br /> Password: test-123
      </span>
    </p>
  </form>
</div>

  );
}
