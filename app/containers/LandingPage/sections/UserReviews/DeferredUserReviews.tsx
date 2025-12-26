'use client';
import dynamic from 'next/dynamic';

const UserReviews = dynamic(() => import('./UserReviews'), { ssr: false });

export default UserReviews;
