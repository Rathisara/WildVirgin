import React from 'react';

export default function TribalSeparator({ className = "" }) {
  return (
    <div className={`flex items-center justify-center my-16 opacity-75 select-none ${className}`}>
      <div className="h-[1px] w-32 bg-gradient-to-r from-transparent to-gold/60" />
      <div className="flex items-center space-x-1 mx-4 text-gold">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v8l-7 4-7-4V7l7-4z" />
        </svg>
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2zm0 2.3L5.33 8.15v7.7L12 19.7l6.67-3.85v-7.7L12 4.3z" />
        </svg>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v8l-7 4-7-4V7l7-4z" />
        </svg>
      </div>
      <div className="h-[1px] w-32 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
