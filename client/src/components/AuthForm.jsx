import { useState } from 'react';

function AuthForm({ mode, onSubmit, isSubmitting, error }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {mode === 'register' ? (
        <FormField
          label="Full name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Aryan Vishwakarma"
        />
      ) : null}

      <FormField
        label="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="aryan@example.com"
      />

      <FormField
        label="Password"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Minimum 6 characters"
      />

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? 'Please wait...' : mode === 'register' ? 'Create account' : 'Login'}
      </button>
    </form>
  );
}

function FormField({ label, name, type, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-stone-700">{label}</span>
      <input
        required
        minLength={name === 'password' ? 6 : undefined}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-stone-950 focus:bg-white"
      />
    </label>
  );
}

export default AuthForm;
