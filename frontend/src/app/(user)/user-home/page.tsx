'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/UserHome'), { ssr: false, loading: () => <div>loading...</div> });
