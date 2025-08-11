import React from 'react';
import { Button } from './atoms/Button';

const NotFound = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6 text-center'>
      <div className='w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6 animate-bounce shadow-inner'>
        <svg xmlns='http://www.w3.org/2000/svg' className='w-12 h-12 text-red-500' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 9v2m0 4h.01M21 12A9 9 0 1112 3a9 9 0 019 9z' />
        </svg>
      </div>

      <h1 className='text-6xl font-extrabold text-gray-800 mb-2 tracking-tight'>404</h1>
      <p className='text-lg text-gray-600 mb-8'>Oops! The page you are looking for doesn’t exist.</p>

      <Button onClick={() => (window.location.href = '/')} className='!w-fit px-6 py-3 text-lg font-medium rounded-full shadow-lg'>
        Back to Dashboard
      </Button>
    </div>
  );
};

export default NotFound;
