import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async ({ name, email, password }) => {
    setError('');
    setIsSubmitting(true);

    try {
      await register({ name, email, password });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your workspace"
      subtitle="Start with a secure account. In the next steps this user identity will own PDFs, annotations, and AI history."
      footer={
        <p className="text-sm text-stone-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-stone-950">
            Login
          </Link>
        </p>
      }
    >
      <AuthForm
        mode="register"
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={error}
      />
    </AuthShell>
  );
}

export default RegisterPage;
