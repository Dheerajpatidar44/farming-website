// import React, { useEffect, useState } from 'react';

// const CustomCursor = () => {
//   const [pos, setPos] = useState({ x: -100, y: -100 });

//   useEffect(() => {
//     const move = (e) => setPos({ x: e.clientX, y: e.clientY });
//     window.addEventListener('mousemove', move);
//     return () => window.removeEventListener('mousemove', move);
//   }, []);

//   return (
//     <div
//       style={{
//         position: 'fixed',
//         top: pos.y + 'px',
//         left: pos.x + 'px',
//         width: 25,
//         height: 25,
//         backgroundColor: 'rgba(0, 150, 136, 0.7)',
//         borderRadius: '50%',
//         pointerEvents: 'none',
//         transform: 'translate(-50%, -50%)',
//         zIndex: 9999,
//         transition: 'background-color 0.15s ease',
//       }}
//     />
//   );
// };

// export default CustomCursor;
