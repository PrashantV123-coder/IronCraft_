'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/ListServices'), { ssr: false, loading: () => <div>loading...</div> });
