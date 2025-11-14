import React from 'react';

const Loading = () => {
  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50'>
         <div className="flex items-center justify-center min-h-screen">
      <div className="relative w-24 h-24 animate-spin" style={{ animation: 'spin 2s linear infinite' }}>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-gray-200 rounded-full"
            style={{
              top: `${50 + 40 * Math.sin((i * Math.PI) / 4)}%`,
              left: `${50 + 40 * Math.cos((i * Math.PI) / 4)}%`,
              transform: 'translate(-50%, -50%)',
            }}
          ></div>
        ))}
      </div>
    </div>
    </div>
   
  );
};

export default Loading;
