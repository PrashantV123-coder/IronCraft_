'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/GateProducts'), { ssr: false, loading: () => <div>loading...</div> });
