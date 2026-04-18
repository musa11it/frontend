import { Link } from 'react-router-dom';
import { useState } from 'react';

const Registration = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: connect to auth API
  };

  const handleSocialLogin = (provider: string) => {
    console.log(provider);
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 overflow-hidden">
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-sm">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
            <h1 className="text-2xl font-display font-bold text-gray-900 text-center mb-2">Create account</h1>
            <p className="text-gray-600 text-center text-sm mb-6">Join Sohoza and get started</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Sign up
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-sohoza-50 text-gray-600 hover:text-sohoza-500 transition"
                aria-label="Google"
              >
                <span className="text-lg font-semibold">G</span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('Facebook')}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-sohoza-50 text-gray-600 hover:text-sohoza-500 transition"
                aria-label="Facebook"
              >
                <span className="text-lg font-semibold">f</span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('Twitter')}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-sohoza-50 text-gray-600 hover:text-sohoza-500 transition"
                aria-label="Twitter"
              >
                <span className="text-lg font-semibold">𝕏</span>
              </button>
            </div>

            <p className="text-center text-sm text-gray-600 mt-3">
              Already have an account?{' '}
              <Link to="/login" className="text-sohoza-500 hover:text-sohoza-600 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
