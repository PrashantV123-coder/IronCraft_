'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/UserLogin'), { ssr: false, loading: () => <div>loading...</div> });
