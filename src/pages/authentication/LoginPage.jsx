import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { TextInput } from '../../components/forms/TextInput/TextInput';
import { PasswordInput } from '../../components/forms/PasswordInput/PasswordInput';
import { Button } from '../../components/common/Button/Button';
import { Badge } from '../../components/common/Badge/Badge';
import { Modal } from '../../components/feedback/Modal/Modal';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { ROUTES } from '../../config/constants';
import { validateEmail, validatePassword } from '../../utils/validators';
import { Lock, Mail, ArrowRight } from 'lucide-react';

export const LoginPage = () => {
  const [email, setEmail] = useState('arjun@glimmer.in');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [role, setRole] = useState('BUYER'); // BUYER | ARTISAN
  const [errors, setErrors] = useState({});
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const { login, forgotPassword, loading } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || (role === 'ARTISAN' ? ROUTES.ARTISAN_DASHBOARD : ROUTES.BUYER_DASHBOARD);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);

    if (emailErr || passErr) {
      setErrors({ email: emailErr, password: passErr });
      return;
    }

    setErrors({});
    try {
      await login({ email, password, role }, rememberMe);
      addNotification(`Vanakkam! Signed in as ${role === 'ARTISAN' ? 'Master Artisan' : 'Patron'}.`, 'success');
      navigate(from, { replace: true });
    } catch (err) {
      addNotification(err.message || 'Failed to sign in. Please verify credentials.', 'error');
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    const err = validateEmail(forgotEmail);
    if (err) {
      addNotification(err, 'error');
      return;
    }
    await forgotPassword(forgotEmail);
    addNotification(`Password reset link dispatched to ${forgotEmail}`, 'info');
    setIsForgotOpen(false);
    setForgotEmail('');
  };

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <Link to={ROUTES.HOME} style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-2xl)', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>
          GLIMMER<span style={{ color: 'var(--color-gold)' }}>.</span>
        </Link>
        <h2 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>
          Sign In to Your Account
        </h2>
        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
          Access your patronage orders, wishlist, and heritage certificates.
        </p>
      </div>

      {/* Role Switcher */}
      <div style={{
        display: 'flex',
        backgroundColor: 'var(--color-bg-warm)',
        padding: '4px',
        borderRadius: 'var(--radius-md)',
        marginBottom: 'var(--space-6)',
        border: '1px solid var(--color-border)',
      }}>
        <button
          type="button"
          onClick={() => setRole('BUYER')}
          style={{
            flex: 1,
            padding: '0.5rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: 'var(--font-xs)',
            fontWeight: 'var(--font-weight-semibold)',
            backgroundColor: role === 'BUYER' ? 'var(--color-surface)' : 'transparent',
            color: role === 'BUYER' ? 'var(--color-primary-dark)' : 'var(--color-text-muted)',
            boxShadow: role === 'BUYER' ? 'var(--shadow-sm)' : 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Patron / Buyer
        </button>
        <button
          type="button"
          onClick={() => setRole('ARTISAN')}
          style={{
            flex: 1,
            padding: '0.5rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: 'var(--font-xs)',
            fontWeight: 'var(--font-weight-semibold)',
            backgroundColor: role === 'ARTISAN' ? 'var(--color-surface)' : 'transparent',
            color: role === 'ARTISAN' ? 'var(--color-primary-dark)' : 'var(--color-text-muted)',
            boxShadow: role === 'ARTISAN' ? 'var(--shadow-sm)' : 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Master Artisan Studio
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <TextInput
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          leftIcon={<Mail size={18} />}
          required
        />

        <PasswordInput
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          leftIcon={<Lock size={18} />}
          required
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 'var(--font-xs)' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember Me
          </label>
          <button
            type="button"
            onClick={() => setIsForgotOpen(true)}
            style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            Forgot Password?
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={loading}
          rightIcon={<ArrowRight size={18} />}
        >
          Sign In as {role === 'ARTISAN' ? 'Artisan' : 'Patron'}
        </Button>
      </form>

      <div style={{ marginTop: 'var(--space-6)', textAlign: 'center', fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
        New to Glimmer?{' '}
        <Link to={ROUTES.REGISTER} style={{ color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>
          Register Account
        </Link>
      </div>

      {/* Forgot Password Modal */}
      <Modal isOpen={isForgotOpen} onClose={() => setIsForgotOpen(false)} title="Reset Your Password">
        <form onSubmit={handleForgotSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginTop: '1rem' }}>
          <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)' }}>
            Enter your registered email address and we will dispatch a password recovery link.
          </p>
          <TextInput
            label="Email Address"
            type="email"
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            required
          />
          <Button type="submit" variant="primary" size="md">
            Dispatch Reset Link
          </Button>
        </form>
      </Modal>
    </div>
  );
};
