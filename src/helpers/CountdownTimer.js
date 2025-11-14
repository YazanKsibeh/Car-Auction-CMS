import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ apiTimeInSeconds, finishtime, width = 120, height = 120 }) => {
  const totalTime = 5 * 60 * 1000; // Convert finish time to milliseconds
  const [time, setTime] = useState(1 * 1000); // Current time in milliseconds
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let interval = null;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 10); // Decrease by 10 ms
      }, 10);
    } else if (time <= 0) {
      clearInterval(interval);
      setIsActive(false); // Stop the timer
    }

    return () => clearInterval(interval);
  }, [isActive, time]);

  // Time calculations
  const hours = Math.floor(time / (60 * 60 * 1000));
  const minutes = Math.floor((time % (60 * 60 * 1000)) / (60 * 1000));
  const seconds = Math.floor((time % (60 * 1000)) / 1000);
  const milliseconds = Math.floor((time % 1000) / 10);

  // Circular progress calculations
  const radius = 50; // Radius of the circle
  const circumference = 2 * Math.PI * radius; // Circumference of the circle
  const progress = (time / totalTime) * circumference; // Progress calculation

  return (
    <div className="flex items-center justify-center">
      <div
        className="relative"
        style={{ width: `${width}px`, height: `${height}px` }}
      >
        <svg
          className="absolute top-0 left-0 w-full h-full transform rotate-[-90deg]"
          viewBox="0 0 120 120"
        >
          {/* Background circle */}
          <circle
            className="text-[#d5d5d5]"
            stroke="currentColor"
            strokeWidth="10"
            fill="none"
            r={radius}
            cx="60"
            cy="60"
          />
          {/* Progress circle */}
          <circle
            className="text-[#297EFF]"
            stroke="currentColor"
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            fill="none"
            r={radius}
            cx="60"
            cy="60"
            style={{ transition: 'stroke-dashoffset 0.1s linear' }}
          />
        </svg>
        {/* Time display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-md text-[#383636]">
          <span>
            {hours}:{minutes < 10 ? `0${minutes}` : minutes}:
            {seconds < 10 ? `0${seconds}` : seconds}:
            {milliseconds < 10 ? `0${milliseconds}` : milliseconds}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;

// import React, { useState, useEffect } from 'react';

// const CountdownTimer = ({ apiTimeInSeconds, finishtime ,width,height}) => {
//   const totalTime = finishtime * 1000; 
//   const [time, setTime] = useState(apiTimeInSeconds * 1000); 
//   const [isActive, setIsActive] = useState(true);

//   useEffect(() => {
//     let interval = null;
//     if (isActive && time > 0) {
//       interval = setInterval(() => {
//         setTime((prevTime) => prevTime - 10); 
//       }, 10);
//     } else if (time <= 0) {
//       clearInterval(interval);
//       setIsActive(false);
//     }
//     return () => clearInterval(interval);
//   }, [isActive, time]);

//   const hours = Math.floor(time / (60 * 60 * 1000));
//   const minutes = Math.floor((time % (60 * 60 * 1000)) / (60 * 1000));
//   const seconds = Math.floor((time % (60 * 1000)) / 1000);
//   const milliseconds = Math.floor((time % 1000) / 10);

//   const radius = 50;
//   const circumference = 2 * Math.PI * radius;
//   const progress = (time / totalTime) * circumference;

//   return (
//     <div className="flex items-center justify-center ">
//       <div className={`relative w-[${width}] h-[${height}] `}>
//         <svg className="absolute top-0 left-0 w-full h-full transform rotate-[-90deg]" width="100%" height="100%" viewBox="0 0 120 120">
//           <circle
//             className="text-white"
//             stroke="currentColor"
//             strokeWidth="0"
//             fill="currentColor"
//             r="50"
//             cx="60"
//             cy="60"
//           />
//           <circle
//             className="text-[#d5d5d5]"
//             stroke="currentColor"
//             strokeWidth="10"
//             fill="none"
//             r="50"
//             cx="60"
//             cy="60"
//           />
//           <circle
//             className="text-[#383636]"
//             stroke="currentColor"
//             strokeWidth="10"
//             strokeDasharray={circumference}
//             strokeDashoffset={circumference - progress}
//             fill="none"
//             r="50"
//             cx="60"
//             cy="60"
//             style={{ transition: 'stroke-dashoffset 0.1s linear' }}
//           />
//         </svg>

//         <div className="absolute inset-0 flex flex-col items-center justify-center text-md text-[#297EFF]">
//           <span>
//             {hours}:{minutes < 10 ? `0${minutes}` : minutes}:
//             {seconds < 10 ? `0${seconds}` : seconds}:
//             {milliseconds < 10 ? `0${milliseconds}` : milliseconds}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CountdownTimer;
// import React, { useState, useEffect, useRef } from "react";

// const CountdownTimer = ({ apiTimeInSeconds, finishtime, width, height }) => {
//   console.log('int---', apiTimeInSeconds)
//   console.log('secc---', finishtime)
//   const totalTime = finishtime * 1000; // Total time in milliseconds
//   const initialTime = apiTimeInSeconds * 1000; // Remaining time in milliseconds
//   const [time, setTime] = useState(initialTime); // State to track remaining time
//   const lastUpdate = useRef(performance.now()); // Reference to track the last update time

//   useEffect(() => {
//     let isRunning = true;

//     const tick = () => {
//       if (!isRunning) return;

//       const now = performance.now(); // Get the current high-precision timestamp
//       const elapsed = now - lastUpdate.current; // Time elapsed since last update
//       lastUpdate.current = now; // Update the reference to the current time

//       const newTime = Math.max(time - elapsed, 0); // Calculate remaining time
//       setTime(newTime); // Update the state

//       if (newTime > 0) {
//         requestAnimationFrame(tick); // Schedule the next update
//       }
//     };

//     // Start the timer
//     requestAnimationFrame(tick);

//     return () => {
//       isRunning = false; // Stop the timer on cleanup
//     };
//   }, [time]);

//   // Calculate hours, minutes, seconds, and milliseconds
//   const hours = Math.floor(time / (60 * 60 * 1000));
//   const minutes = Math.floor((time % (60 * 60 * 1000)) / (60 * 1000));
//   const seconds = Math.floor((time % (60 * 1000)) / 1000);
//   const milliseconds = Math.floor((time % 1000) / 10);

//   // Circle progress calculations
//   const radius = 50;
//   const circumference = 2 * Math.PI * radius;
//   const progress = (time / totalTime) * circumference;

//   return (
//     <div className="flex items-center justify-center">
//       <div className={`relative w-[${width}] h-[${height}]`}>
//         <svg
//           className="absolute top-0 left-0 w-full h-full transform rotate-[-90deg]"
//           width="100%"
//           height="100%"
//           viewBox="0 0 120 120"
//         >
//           {/* Background circle */}
//           <circle
//             className="text-white"
//             stroke="currentColor"
//             strokeWidth="0"
//             fill="currentColor"
//             r="50"
//             cx="60"
//             cy="60"
//           />
//           {/* Outer circle (gray) */}
//           <circle
//             className="text-[#d5d5d5]"
//             stroke="currentColor"
//             strokeWidth="10"
//             fill="none"
//             r="50"
//             cx="60"
//             cy="60"
//           />
//           {/* Progress circle */}
//           <circle
//             className="text-[#383636]"
//             stroke="currentColor"
//             strokeWidth="10"
//             strokeDasharray={circumference}
//             strokeDashoffset={circumference - progress}
//             fill="none"
//             r="50"
//             cx="60"
//             cy="60"
//           />
//         </svg>

//         {/* Timer text */}
//         <div className="absolute inset-0 flex flex-col items-center justify-center text-md text-[#297EFF]">
//           <span>
//             {hours}:{minutes < 10 ? `0${minutes}` : minutes}:
//             {seconds < 10 ? `0${seconds}` : seconds}:
//             {milliseconds < 10 ? `0${milliseconds}` : milliseconds}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CountdownTimer;

