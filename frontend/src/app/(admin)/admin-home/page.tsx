'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/AdminPanel'), { ssr: false, loading: () => <div>loading...</div> });
