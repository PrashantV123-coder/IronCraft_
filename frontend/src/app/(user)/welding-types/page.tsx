'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/WeldingTypes'), { ssr: false, loading: () => <div>loading...</div> });
