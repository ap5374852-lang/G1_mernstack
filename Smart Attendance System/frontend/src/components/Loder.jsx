// import React, { useEffect, useState, useRef } from "react";
// import "../styles/outer/Loder.css";

// const words = [
//   "Welcome to", "Bonjour", "Hola", "Ciao", "नमस्ते", 
//   "こんにちは", "Guten Tag", "Olá", "Привет", "Welcome to", "Fortune Cloud"
// ];

// const Loder = ({ onFinished }) => { // 1. onFinished Prop add kiya
//   const [index, setIndex] = useState(0);
//   const [dim, setDim] = useState({ w: window.innerWidth, h: window.innerHeight });
//   const timerRef = useRef(null);

//   useEffect(() => {
//     timerRef.current = setTimeout(() => {
//       setIndex(prev => (prev < words.length - 1 ? prev + 1 : prev));
//     }, index === 0 ? 120 : index === words.length - 1 ? 1400 : 100);

//     // 2. Sync Logic: Jab "Fortune Cloud" dikh jaye aur animation khatam hone wala ho
//     if (index === words.length - 1) {
//       setTimeout(() => {
//         if (onFinished) onFinished(); 
//       }, 2500); // 2.5s baad page dikhana shuru karega
//     }

//     return () => clearTimeout(timerRef.current);
//   }, [index, onFinished]);

//   useEffect(() => {
//     const handleResize = () => setDim({ w: window.innerWidth, h: window.innerHeight });
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const initialPath = `M0 0 L${dim.w} 0 L${dim.w} ${dim.h} Q${dim.w / 2} ${dim.h + 300} 0 ${dim.h} L0 0`;
//   const targetPath = `M0 0 L${dim.w} 0 L${dim.w} ${dim.h} Q${dim.w / 2} ${dim.h} 0 ${dim.h} L0 0`;

//   return (
//     <div className="loader-wrapper">
//       <div className="loader-text-css">
//         <span className="dot"></span>
//         <span className={index === words.length - 1 ? "final-word" : ""}>
//           {words[index]}
//         </span>
//       </div>
//       <svg className="loader-svg">
//         <path d={initialPath} fill="#B2EBF2">
//           <animate attributeName="d" to={targetPath} dur="0.98s" begin="2.2s" fill="freeze" />
//         </path>
//       </svg>
//     </div>
//   );
// };

// export default Loder;


import React, { useEffect, useState, useRef } from "react";
import "../styles/outer/Loder.css";

const words = [
  "Welcome to",
  "Bonjour",
  "Hola",
  "Ciao",
  "नमस्ते",
  "こんにちは",
  "Guten Tag",
  "Olá",
  "Привет",
  "Welcome to",
  "Fortune Cloud"
];

const Loder = ({ onFinished }) => {
  const [index, setIndex] = useState(0);
  const [dim, setDim] = useState({ w: window.innerWidth, h: window.innerHeight });
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setIndex(prev => (prev < words.length - 1 ? prev + 1 : prev));
    }, index === 0 ? 120 : index === words.length - 1 ? 1400 : 100);

    if (index === words.length - 1) {
      setTimeout(() => {
        if (onFinished) onFinished();
      }, 2800); // Extended for smoother reveal
    }

    return () => clearTimeout(timerRef.current);
  }, [index, onFinished]);

  useEffect(() => {
    const handleResize = () => setDim({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Enhanced curve for dramatic effect
  const initialPath = `M0 0 L${dim.w} 0 L${dim.w} ${dim.h} Q${dim.w / 2} ${dim.h + 200} 0 ${dim.h} L0 0`;
  const targetPath = `M0 0 L${dim.w} 0 L${dim.w} ${dim.h} Q${dim.w / 2} ${dim.h} 0 ${dim.h} L0 0`;

  return (
    <div className="loader-wrapper">
      <div className="loader-text-css">
        <span className="dot"></span>
        <span className={index === words.length - 1 ? "final-word" : ""}>
          {words[index]}
        </span>
      </div>
      <svg className="loader-svg">
        <path d={initialPath} fill="#B2EBF2">
          <animate
            attributeName="d"
            to={targetPath}
            dur="1.2s"
            begin="2.3s"
            fill="freeze"
            calcMode="spline"
            keySplines="0.76, 0, 0.24, 1"
          />
        </path>
      </svg>
    </div>
  );
};

export default Loder;