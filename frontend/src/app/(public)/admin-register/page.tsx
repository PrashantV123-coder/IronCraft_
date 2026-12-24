'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/AdminRegister'), { ssr: false, loading: () => <div>loading...</div> });
