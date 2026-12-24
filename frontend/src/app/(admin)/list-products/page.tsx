'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/ListProducts'), { ssr: false, loading: () => <div>loading...</div> });
