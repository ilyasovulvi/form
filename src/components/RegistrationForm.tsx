import React, { useState, useRef } from 'react';
import FormField from './FormField';
import type { FormValues, FormErrors, SubmitStatus } from '../types/form';
import { validateSyncField, mockCheckUsernameUniqueness } from '../utils/validation';

const RegistrationForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [asyncErrors, setAsyncErrors] = useState<FormErrors>({});
  const [validatingFields, setValidatingFields] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({ loading: false, error: null, success: false });

  const debounceTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const runAsyncValidation = (name: keyof FormValues, value: string) => {
    if (debounceTimers.current[name]) {
      clearTimeout(debounceTimers.current[name]);
    }

    setAsyncErrors(prev => ({ ...prev, [name]: '' }));

    if (!value.trim() || validateSyncField(name, value)) return;

    setValidatingFields(prev => ({ ...prev, [name]: true }));

    debounceTimers.current[name] = setTimeout(async () => {
      try {
        if (name === 'username') {
          const isUnique = await mockCheckUsernameUniqueness(value);
          if (!isUnique) {
            setAsyncErrors(prev => ({ ...prev, username: 'This username is already taken.' }));
          }
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Validation failed.';
        setAsyncErrors(prev => ({ ...prev, [name]: errorMessage }));
      } finally {
        setValidatingFields(prev => ({ ...prev, [name]: false }));
      }
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as { name: keyof FormValues; value: string };
    setValues(prev => ({ ...prev, [name]: value }));

    const syncError = validateSyncField(name, value);
    setErrors(prev => ({ ...prev, [name]: syncError }));

    if (name === 'username') {
      runAsyncValidation(name, value);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target as { name: keyof FormValues; value: string };
    const syncError = validateSyncField(name, value);
    setErrors(prev => ({ ...prev, [name]: syncError }));
  };

  const hasSyncErrors = Object.values(errors).some(err => !!err);
  const hasAsyncErrors = Object.values(asyncErrors).some(err => !!err);
  const isCurrentlyValidating = Object.values(validatingFields).some(val => val);
  const allFieldsFilled = values.username && values.email && values.password;

  const isSubmitDisabled = hasSyncErrors || hasAsyncErrors || isCurrentlyValidating || !allFieldsFilled || submitStatus.loading;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitDisabled) return;

    setSubmitStatus({ loading: true, error: null, success: false });

    setTimeout(() => {
      if (values.email.includes('fail')) {
        setSubmitStatus({
          loading: false,
          error: 'Registration failed. Server endpoint error.',
          success: false,
        });
      } else {
        setSubmitStatus({ loading: false, error: null, success: true });
        setValues({ username: '', email: '', password: '' });
        setErrors({});
        setAsyncErrors({});
      }
    }, 1500);
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: '450px',
      boxSizing: 'border-box',
      margin: '40px auto',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      backgroundColor: '#fff',
      fontFamily: 'sans-serif'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Create Account</h2>

      {submitStatus.success && (
        <div style={{ padding: '12px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '6px', marginBottom: '20px' }}>
          ✓ Registered successfully!
        </div>
      )}

      {submitStatus.error && (
        <div style={{ padding: '12px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '6px', marginBottom: '20px' }}>
          ⚠ {submitStatus.error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <FormField
          label="Username"
          name="username"
          value={values.username}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.username || asyncErrors.username}
          isValidating={validatingFields.username}
          placeholder="Type 'admin' or 'offline'"
        />

        <FormField
          label="Email Address"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          placeholder="name@domain.com"
        />

        <FormField
          label="Password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
          placeholder="Min 6 characters"
        />

        <button
          type="submit"
          disabled={isSubmitDisabled}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: isSubmitDisabled ? '#cccccc' : '#007bff',
            color: isSubmitDisabled ? '#666666' : '#ffffff',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: isSubmitDisabled ? 'not-allowed' : 'pointer',
            marginTop: '10px'
          }}
        >
          {submitStatus.loading ? 'Processing...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;