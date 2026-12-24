'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import('@/views/EditListedProduct'), { ssr: false, loading: () => <div>loading...</div> });
