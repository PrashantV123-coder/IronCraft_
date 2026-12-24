'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/BookSlot'), { ssr: false, loading: () => <div>loading...</div> });
