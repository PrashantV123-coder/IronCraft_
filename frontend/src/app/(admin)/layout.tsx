'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
export default function Guard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (localStorage.getItem('tokenA')) setOk(true);
    else router.replace('/admin-login');
  }, [router]);
  return ok ? children : null;
}
