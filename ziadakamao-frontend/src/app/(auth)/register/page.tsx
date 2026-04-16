'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'sonner';
import { useAppDispatch } from '@/store/hooks';
import { useRegisterMutation } from '@/store/api/authApi';
import { setCredentials } from '@/store/slices/auth.slice';
import { registerSchema, type RegisterForm } from '@/lib/validations/auth.schema';

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [register, { isLoading }] = useRegisterMutation();

  const {
    register: reg,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterForm) => {
    try {
      const { confirmPassword: _, ...payload } = data;
      const result = await register({ ...payload, phone: payload.phone || undefined }).unwrap();
      dispatch(setCredentials(result));
      toast.success('Account created! Let\'s set up your profile.');
      router.push('/onboarding');
    } catch (err: any) {
      toast.error(err?.data?.error?.message || 'Registration failed. Please try again.');
    }
  };

  const fields = [
    { name: 'fullName' as const, label: 'Full Name', type: 'text', placeholder: 'Ahmed Ali Khan' },
    { name: 'email' as const, label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
    { name: 'phone' as const, label: 'Phone Number (Optional)', type: 'tel', placeholder: '+92 300 1234567' },
    { name: 'password' as const, label: 'Password', type: 'password', placeholder: '••••••••' },
    { name: 'confirmPassword' as const, label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
  ];

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-sm border border-surface-200">
      <div className="text-center mb-8">
        <Image
          src="/vertical-logo.png"
          alt="ZiadaKamao"
          width={140}
          height={140}
          priority
          className="mx-auto w-28 h-auto mb-4"
        />
        <p className="text-surface-400 text-sm">Create your free account to get started</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {fields.map(({ name, label, type, placeholder }) => (
          <div key={name}>
            <label className="block text-sm font-semibold text-surface-600 mb-1.5">{label}</label>
            <input
              {...reg(name)}
              type={type}
              placeholder={placeholder}
              className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-light outline-none transition text-surface-800"
            />
            {errors[name] && (
              <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-electric text-white font-bold rounded-xl shadow-lg disabled:opacity-60 transition"
        >
          {isLoading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <p className="text-center text-surface-400 text-sm mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-brand-blue font-semibold hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
