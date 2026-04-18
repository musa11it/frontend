import { Link } from 'react-router-dom';
import { useState } from 'react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: call reset API
    setSent(true);
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 overflow-hidden">
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-sm">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
            {!sent ? (
              <>
                <h1 className="text-2xl font-display font-bold text-gray-900 text-center mb-2">Forgot password?</h1>
                <p className="text-gray-600 text-center text-sm mb-6">
                  Enter your email and we&apos;ll send you a link to reset your password.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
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
                  <button type="submit" className="btn-primary w-full">
                    Send reset link
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-full bg-sohoza-50 flex items-center justify-center text-sohoza-500 mx-auto mb-4 text-2xl">
                  ✓
                </div>
                <h2 className="text-xl font-display font-bold text-gray-900 mb-2">Check your email</h2>
                <p className="text-gray-600 text-sm mb-6">
                  We&apos;ve sent a password reset link to <strong>{email}</strong>. Click the link to set a new password.
                </p>
                <Link to="/login" className="text-sohoza-500 hover:text-sohoza-600 font-medium text-sm">
                  Back to sign in
                </Link>
              </div>
            )}

            <p className="text-center text-sm text-gray-600 mt-6">
              <Link to="/login" className="text-sohoza-500 hover:text-sohoza-600 font-medium">
                ← Back to login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
