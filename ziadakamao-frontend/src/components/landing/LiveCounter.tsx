'use client';

import { useEffect, useState } from 'react';
import { formatPkr } from '@/lib/utils/formatPkr';

export function LiveCounter() {
  const [totalPkr, setTotalPkr] = useState<number | null>(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

    const fetchTotal = async () => {
      try {
        const res = await fetch(`${apiUrl}/income/platform-total`);
        if (res.ok) {
          const json = await res.json();
          setTotalPkr(json.data?.totalPkr ?? null);
        }
      } catch { /* silent */ }
    };

    fetchTotal();
    const interval = setInterval(fetchTotal, 30_000);
    return () => clearInterval(interval);
  }, []);

  if (totalPkr === null) return null;

  return (
    <section className="bg-income-green px-6 py-10 text-center">
      <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-2">
        Platform Total — Live
      </p>
      <p className="text-white font-black text-5xl lg:text-6xl">{formatPkr(totalPkr)}</p>
      <p className="text-white/70 text-base mt-2">earned by Pakistani freelancers on ZiadaKamao</p>
    </section>
  );
}
