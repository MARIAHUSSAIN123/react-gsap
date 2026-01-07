import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./App.css";

const TimelineExample = () => {
  const container = useRef();
  const ballRef = useRef();
  const textRef = useRef();

  useGSAP(() => {
    // 1. Timeline banayi
    const tl = gsap.timeline();

    // 2. Sequence shuru
    tl.from(ballRef.current, { 
        y: -400, 
        duration: 1.2, 
        ease: "bounce.out" 
    })
    .to(ballRef.current, { 
        backgroundColor: "#3b82f6", // Blue ho jaye
        borderRadius: "20px",       // Square jaisa ban jaye
        scaleX: 1.5,                // Thora phail jaye
        duration: 0.6 
    })
    .from(textRef.current, { 
        y: 50, 
        opacity: 0, 
        duration: 0.8,
        ease: "back.out(1.7)" // Ye niche se halka sa jhatka kha kar upar ayega
    });

  }, { scope: container });

  return (
    <div ref={container} className="h-screen bg-zinc-950 flex flex-col items-center justify-center gap-10">
      
      {/* Ye rahi hamari ball */}
      <div 
        ref={ballRef} 
        className="w-24 h-24 bg-yellow-400 rounded-full shadow-2xl shadow-yellow-500/20"
      ></div>

      {/* Ye raha hamara text jo ball ke baad ayega */}
      <h1 
        ref={textRef} 
        className="text-white text-6xl font-black tracking-tighter"
      >
        BOUNCE!
      </h1>

    </div>
  );
};

export default TimelineExample;