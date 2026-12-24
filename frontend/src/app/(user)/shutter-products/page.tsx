'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/ShutterProducts'), { ssr: false, loading: () => <div>loading...</div> });
