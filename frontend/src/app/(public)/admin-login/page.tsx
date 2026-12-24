'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/AdminLogin'), { ssr: false, loading: () => <div>loading...</div> });
