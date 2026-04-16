'use client';

import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectCurrentUser, logout, setUser } from '@/store/slices/auth.slice';
import { useUpdateMeMutation } from '@/store/api/usersApi';
import { useGetMyShareCardQuery } from '@/store/api/shareCardApi';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { LogOut, Share2, ChevronRight, Shield, User } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector(selectCurrentUser);
  const { data: shareCard } = useGetMyShareCardQuery();
  const [updateMe, { isLoading }] = useUpdateMeMutation();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [city, setCity] = useState(user?.city || '');
  const [isPublicProfile, setIsPublicProfile] = useState(user?.isPublicProfile ?? true);

  const handleSave = async () => {
    try {
      const updated = await updateMe({ fullName, city, isPublicProfile }).unwrap();
      dispatch(setUser(updated));
      toast.success('Profile updated successfully');
    } catch {
      toast.error('Could not update profile. Please try again.');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    router.replace('/login');
  };

  const tierLabel: Record<string, string> = {
    free: 'Free Plan',
    pro: 'Pro Plan',
    plus: 'Plus Plan',
    b2b: 'Business Plan',
  };

  const tierBadge: Record<string, string> = {
    free: 'bg-surface-100 text-surface-500',
    pro: 'bg-brand-light text-brand-blue',
    plus: 'bg-income-lgreen text-income-green',
    b2b: 'bg-streak-lfire text-streak-fire',
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">Settings</h1>
        <p className="text-surface-400 text-sm mt-0.5">Manage your account and profile</p>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-blue to-brand-electric flex items-center justify-center text-white font-black text-2xl shrink-0">
          {user?.fullName?.charAt(0) || 'U'}
        </div>
        <div>
          <p className="text-brand-navy font-black text-lg">{user?.fullName}</p>
          <p className="text-surface-400 text-sm">{user?.email}</p>
          <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mt-1 ${tierBadge[user?.subscriptionTier || 'free']}`}>
            {tierLabel[user?.subscriptionTier || 'free']}
          </span>
        </div>
      </div>

      {/* Profile form */}
      <div className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <User className="w-4 h-4 text-brand-blue" />
          <h2 className="text-brand-navy font-black">Profile Information</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="fullName" className="text-xs text-surface-600 font-bold">Full Name</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="rounded-xl"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="city" className="text-xs text-surface-600 font-bold">City</Label>
            <Input
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Lahore, Karachi, Islamabad..."
              className="rounded-xl"
            />
          </div>
        </div>

        <div className="flex items-center justify-between py-2 border-t border-surface-100">
          <div>
            <p className="text-brand-navy font-bold text-sm">Public Profile</p>
            <p className="text-surface-400 text-xs">Show your profile in community leaderboard</p>
          </div>
          <button
            onClick={() => setIsPublicProfile(!isPublicProfile)}
            className={`w-12 h-6 rounded-full transition-colors relative ${isPublicProfile ? 'bg-income-green' : 'bg-surface-300'}`}
          >
            <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${isPublicProfile ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <button
          onClick={handleSave}
          disabled={isLoading}
          className="bg-brand-navy text-white font-bold py-2.5 px-6 rounded-xl disabled:opacity-60 hover:bg-[#0D2B6E] transition text-sm"
        >
          {isLoading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Links */}
      <div className="bg-white rounded-2xl border border-surface-200 shadow-sm divide-y divide-surface-100">
        {shareCard && (
          <Link
            href={`/share/${user?.id}`}
            className="flex items-center justify-between p-4 hover:bg-surface-50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-light flex items-center justify-center shrink-0">
                <Share2 className="w-4 h-4 text-brand-blue" />
              </div>
              <div>
                <p className="text-brand-navy font-bold text-sm">Share Card</p>
                <p className="text-surface-400 text-xs">Share your progress publicly</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-surface-400" />
          </Link>
        )}

        {user?.subscriptionTier === 'free' && (
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-streak-lfire flex items-center justify-center shrink-0">
                <Shield className="w-4 h-4 text-streak-fire" />
              </div>
              <div>
                <p className="text-brand-navy font-bold text-sm">Upgrade to Pro</p>
                <p className="text-surface-400 text-xs">Weekly AI recommendations + priority support</p>
              </div>
            </div>
            <span className="bg-brand-electric text-white text-xs font-bold px-3 py-1.5 rounded-xl">
              Upgrade
            </span>
          </div>
        )}
      </div>

      {/* Account details */}
      <div className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm">
        <h2 className="text-brand-navy font-black mb-4">Account Details</h2>
        <div className="space-y-3">
          {[
            { label: 'Email', value: user?.email },
            user?.phone && { label: 'Phone', value: user.phone },
            user?.referralCode && { label: 'Referral Code', value: user.referralCode },
            { label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-PK', { month: 'long', year: 'numeric' }) : '—' },
          ].filter(Boolean).map((item: any) => (
            <div key={item.label} className="flex justify-between items-center text-sm">
              <span className="text-surface-400">{item.label}</span>
              <span className="text-brand-navy font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sign out */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 text-red-500 border border-red-200 font-bold py-2.5 px-5 rounded-xl hover:bg-red-50 transition text-sm"
      >
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>
    </div>
  );
}
