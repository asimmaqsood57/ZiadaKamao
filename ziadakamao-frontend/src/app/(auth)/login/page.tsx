'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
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
      toast.success('Welcome back! 👋');
      if (!result.user.isOnboardingComplete) {
        router.push('/onboarding');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      toast.error(err?.data?.error?.message || 'Login fail ho gaya — dobara try karein');
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-sm border border-surface-200">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-brand-blue to-brand-electric rounded-2xl mb-4">
          <span className="text-white font-black text-xl">₨</span>
        </div>
        <h1 className="text-2xl font-black text-brand-navy">ZiadaKamao</h1>
        <p className="text-surface-400 text-sm mt-1">Apne account mein login karein</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-surface-600 mb-1.5">
            Email Address
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder="ahmed@example.com"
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
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-electric text-white font-bold rounded-xl shadow-lg disabled:opacity-60 transition"
        >
          {isLoading ? 'Login ho raha hai...' : 'Login →'}
        </button>
      </form>

      <p className="text-center text-surface-400 text-sm mt-6">
        Account nahi hai?{' '}
        <Link href="/register" className="text-brand-blue font-semibold">
          Register karein
        </Link>
      </p>
    </div>
  );
}
