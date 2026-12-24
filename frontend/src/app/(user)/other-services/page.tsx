'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/OtherServices'), { ssr: false, loading: () => <div>loading...</div> });
