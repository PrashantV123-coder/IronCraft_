'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/AdminOrders'), { ssr: false, loading: () => <div>loading...</div> });
