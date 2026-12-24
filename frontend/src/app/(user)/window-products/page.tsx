'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/WindowProduct'), { ssr: false, loading: () => <div>loading...</div> });
