'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/GrillProducts'), { ssr: false, loading: () => <div>loading...</div> });
