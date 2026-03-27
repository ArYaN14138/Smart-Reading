import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async ({ email, password }) => {
    setError('');
    setIsSubmitting(true);

    try {
      await login({ email, password });
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Login to continue building your personal PDF library and AI-powered reading workspace."
      footer={
        <p className="text-sm text-stone-600">
          New here?{' '}
          <Link to="/register" className="font-semibold text-stone-950">
            Create an account
          </Link>
        </p>
      }
    >
      <AuthForm
        mode="login"
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={error}
      />
    </AuthShell>
  );
}

export default LoginPage;
