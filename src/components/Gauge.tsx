import React from 'react';
import { motion } from 'framer-motion';

interface GaugeProps {
  score: number;
}

export const Gauge: React.FC<GaugeProps> = ({ score }) => {
  // Gauge configuration
  const radius = 85;
  const strokeWidth = 14;
  const center = 110;
  
  // We want a semi-circle (180 degrees).
  // 0% = 180 deg (left)
  // 100% = 0 deg (right)
  
  const arcLength = Math.PI * radius;
  const scoreOffset = arcLength * (1 - score / 100);

  // Target Marker at 70%
  // Angle for 70%: 
  // 0% -> PI
  // 100% -> 0
  // 70% -> PI - (0.7 * PI) = 0.3 * PI radians
  const targetAngle = 0.3 * Math.PI;

  // Inner marker coordinates (for the line start)
  const innerR = radius - strokeWidth/2 - 2;
  const outerR = radius + strokeWidth/2 + 2;
  
  const tx1 = center + innerR * Math.cos(targetAngle);
  const ty1 = center - innerR * Math.sin(targetAngle);
  const tx2 = center + outerR * Math.cos(targetAngle);
  const ty2 = center - outerR * Math.sin(targetAngle);

  // Tooltip connection line end point (near the target)
  // We'll point to the outer edge of the target marker
  
  return (
    <div className="relative flex flex-col items-center justify-center w-[340px] h-[260px]">
      
      {/* Tooltip */}
      <motion.div 
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute top-[-20px] right-[-10px] z-30 flex flex-col items-end"
      >
        <div className="bg-white px-4 py-3 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-slate-100 text-[11px] leading-snug w-[170px] text-slate-600 text-left relative">
          You need <span className="font-bold text-slate-900">+27</span> points to reach a <span className="text-green-600 font-extrabold">good</span> score of <span className="font-bold text-slate-900">70</span>
          
          {/* Decorative triangle/arrow if needed, but we use the dotted line */}
        </div>
        
        {/* Dotted Line SVG connecting tooltip to target */}
        <div className="absolute top-[100%] right-[60px] w-[60px] h-[60px] pointer-events-none">
           <svg width="100%" height="100%" viewBox="0 0 60 60" className="overflow-visible">
              {/* Path from top-right (tooltip) to bottom-left (target on gauge) */}
              {/* Adjust coordinates to match visual */}
              <path d="M 40 0 Q 40 30 15 50" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
              <circle cx="15" cy="50" r="2.5" fill="#94a3b8" />
           </svg>
        </div>
      </motion.div>

      <div className="relative mt-8">
        <svg width="280" height="150" viewBox="0 0 220 120" className="overflow-visible">
          <defs>
            <linearGradient id="trackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
            
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
               <stop offset="0%" stopColor="#ef4444" /> {/* Red */}
               <stop offset="60%" stopColor="#ff8a65" /> {/* Light Red/Orange */}
               <stop offset="100%" stopColor="#fbbf24" /> {/* Orange/Yellow */}
            </linearGradient>

            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Track */}
          <path
            d={`M ${center - radius} ${center} A ${radius} ${radius} 0 0 1 ${center + radius} ${center}`}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Foreground Progress */}
          <motion.path
            d={`M ${center - radius} ${center} A ${radius} ${radius} 0 0 1 ${center + radius} ${center}`}
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={arcLength}
            initial={{ strokeDashoffset: arcLength }}
            animate={{ strokeDashoffset: scoreOffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {/* Target Marker (Tick) at 70 */}
          {/* We use a white line to 'cut' the track or a dashed line on top */}
          <line 
            x1={tx1} y1={ty1} 
            x2={tx2} y2={ty2} 
            stroke="white" 
            strokeWidth="3" 
            className="drop-shadow-sm"
          />
          <line 
            x1={tx1} y1={ty1} 
            x2={tx2} y2={ty2} 
            stroke="#cbd5e1" 
            strokeWidth="1" 
            strokeDasharray="2,2"
          />

        </svg>

        {/* Center Text */}
        <div className="absolute top-[80px] left-0 right-0 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-[4rem] leading-none font-bold text-[#ff6b6b]"
          >
            {score}
          </motion.div>
          <div className="text-sm font-semibold text-slate-600 mt-1">Current WealthUp Score</div>
        </div>
      </div>
      
      <div className="mt-6 text-xs text-slate-400 italic font-medium">
        Better than <span className="font-bold text-slate-700">46%</span> of peers
      </div>
    </div>
  );
};
