'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'sonner';
import { useAppDispatch } from '@/store/hooks';
import { useLoginMutation } from '@/store/api/authApi';
import { setCredentials } from '@/store/slices/auth.slice';
import { loginSchema, type LoginForm } from '@/lib/validations/auth.schema';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginForm) => {
    try {
      const result = await login(data).unwrap();
      dispatch(setCredentials(result));
      toast.success('Welcome back!');
      router.push(result.user.isOnboardingComplete ? '/dashboard' : '/onboarding');
    } catch (err: any) {
      toast.error(err?.data?.error?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-sm border border-surface-200">
      <div className="text-center mb-8">
        <Image
          src="/vertical-logo.png"
          alt="ZiadaKamao"
          width={140}
          height={140}
          priority
          className="mx-auto w-32 h-auto mb-4"
        />
        <p className="text-surface-400 text-sm">Sign in to your account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-surface-600 mb-1.5">Email Address</label>
          <input
            {...register('email')}
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-light outline-none transition text-surface-800"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-surface-600 mb-1.5">Password</label>
          <input
            {...register('password')}
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-light outline-none transition text-surface-800"
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-electric text-white font-bold rounded-xl shadow-lg disabled:opacity-60 transition"
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <p className="text-center text-surface-400 text-sm mt-6">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-brand-blue font-semibold hover:underline">
          Create one
        </Link>
      </p>
    </div>
  );
}
