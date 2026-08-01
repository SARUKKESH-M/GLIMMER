import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextInput } from '../../components/forms/TextInput/TextInput';
import { PasswordInput } from '../../components/forms/PasswordInput/PasswordInput';
import { Dropdown } from '../../components/forms/Dropdown/Dropdown';
import { Button } from '../../components/common/Button/Button';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { ROUTES } from '../../config/constants';
import { validateEmail, validatePassword, validateRequired } from '../../utils/validators';
import { User, Mail, Lock, MapPin, ArrowRight } from 'lucide-react';

export const RegisterPage = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [district, setDistrict] = useState('Chennai District');
  const [role, setRole] = useState('BUYER'); // BUYER | ARTISAN
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState({});

  const { register, loading } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameErr = validateRequired(fullName, 'Full Name');
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);

    if (!agreeTerms) {
      addNotification('Please agree to the Heritage Patron Terms & Conditions.', 'warning');
      return;
    }

    if (nameErr || emailErr || passErr) {
      setErrors({ fullName: nameErr, email: emailErr, password: passErr });
      return;
    }

    setErrors({});
    try {
      await register({ fullName, email, password, district, role });
      addNotification('Account created successfully! Welcome to Glimmer.', 'success');
      navigate(role === 'ARTISAN' ? ROUTES.STORY_WIZARD : ROUTES.BUYER_DASHBOARD);
    } catch (err) {
      addNotification(err.message || 'Registration failed.', 'error');
    }
  };

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <Link to={ROUTES.HOME} style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-2xl)', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>
          GLIMMER<span style={{ color: 'var(--color-gold)' }}>.</span>
        </Link>
        <h2 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>
          Create Patron Account
        </h2>
        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
          Join the circle of collectors sustaining Tamil Nadu heritage.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <TextInput
          label="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
          leftIcon={<User size={18} />}
          placeholder="e.g. Arjun Raman"
          required
        />

        <TextInput
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          leftIcon={<Mail size={18} />}
          placeholder="arjun@glimmer.in"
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

        <Dropdown
          label="District / Location"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          options={[
            { value: 'Chennai District', label: 'Chennai District' },
            { value: 'Coimbatore District', label: 'Coimbatore District' },
            { value: 'Thanjavur District', label: 'Thanjavur District' },
            { value: 'Kanchipuram District', label: 'Kanchipuram District' },
            { value: 'Madurai District', label: 'Madurai District' },
            { value: 'Sivaganga (Chettinad)', label: 'Sivaganga (Chettinad)' },
          ]}
        />

        <Dropdown
          label="Account Type"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          options={[
            { value: 'BUYER', label: 'Patron / Art Collector' },
            { value: 'ARTISAN', label: 'Master Artisan Studio' },
          ]}
        />

        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            style={{ marginTop: '0.125rem' }}
          />
          I agree to the GI Authenticity & Direct Patronage Charter.
        </label>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={loading}
          rightIcon={<ArrowRight size={18} />}
        >
          Create Glimmer Account
        </Button>
      </form>

      <div style={{ marginTop: 'var(--space-6)', textAlign: 'center', fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
        Already registered?{' '}
        <Link to={ROUTES.LOGIN} style={{ color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>
          Sign In
        </Link>
      </div>
    </div>
  );
};
