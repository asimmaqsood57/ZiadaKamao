import { HeroSection } from '@/components/landing/HeroSection';
import { LiveCounter } from '@/components/landing/LiveCounter';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { SuccessStories } from '@/components/landing/SuccessStories';
import { PricingSection } from '@/components/landing/PricingSection';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-surface-100">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <Image src="/horizontal-logo.png" alt="ZiadaKamao" width={160} height={40} className="h-9 w-auto" priority />
          <div className="flex items-center gap-2">
            <Link href="/login" className="text-brand-navy text-sm font-bold px-4 py-2 rounded-xl hover:bg-surface-100 transition">
              Sign In
            </Link>
            <Link href="/register" className="bg-brand-electric text-white text-sm font-bold px-5 py-2 rounded-xl hover:bg-brand-blue transition">
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      <HeroSection />
      <LiveCounter />
      <HowItWorks />
      <SuccessStories />
      <PricingSection />

      {/* Footer */}
      <footer className="bg-brand-navy text-white py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            <div>
              <Image
                src="/horizontal-logo.png"
                alt="ZiadaKamao"
                width={180}
                height={46}
                className="h-10 w-auto brightness-0 invert mb-3"
              />
              <p className="text-white/50 text-sm max-w-xs">
                Pakistan&apos;s AI-powered platform for professionals building side income after hours.
              </p>
            </div>
            <div className="flex gap-8 text-sm text-white/60">
              <div className="space-y-2">
                <p className="text-white font-bold text-xs uppercase tracking-wider mb-3">Product</p>
                <Link href="/login" className="block hover:text-white transition">Sign In</Link>
                <Link href="/register" className="block hover:text-white transition">Register</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-6 text-center text-white/40 text-xs">
            © {new Date().getFullYear()} ZiadaKamao. Built for Pakistan&apos;s professionals.
          </div>
        </div>
      </footer>
    </div>
  );
}
