import React from 'react';
import { motion } from 'framer-motion';

interface ScoreItemProps {
  label: string;
  current: number;
  total: number;
}

const ScoreItem: React.FC<ScoreItemProps> = ({ label, current, total }) => {
  const percentage = (current / total) * 100;
  
  // Determine gradient based on percentage or label
  let gradientClass = "bg-slate-200";

  // Specific overrides based on the image
  if (label === "Emergency Funds") gradientClass = "bg-red-500"; // Solid red
  else if (label === "Liquidity") gradientClass = "bg-gradient-to-r from-orange-400 to-orange-300"; // Orange
  else if (label === "Investments") gradientClass = "bg-gradient-to-r from-orange-400 via-yellow-400 to-green-500"; // Orange -> Green
  else if (label === "Health Insurance") gradientClass = "bg-gradient-to-r from-red-400 via-orange-400 to-green-500"; // Red -> Green full spectrum
  else if (label === "Life Insurance") gradientClass = "bg-gradient-to-r from-red-500 to-orange-400"; // Red -> Orange
  else if (label === "Savings") gradientClass = "bg-gradient-to-r from-red-400 via-orange-300 to-green-400"; // Red -> Green
  else if (percentage < 30) gradientClass = "bg-gradient-to-r from-red-500 to-red-400";
  else if (percentage < 70) gradientClass = "bg-gradient-to-r from-red-500 via-orange-400 to-amber-300";
  else gradientClass = "bg-gradient-to-r from-orange-400 via-yellow-400 to-green-500";

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-end text-sm">
        <span className="font-semibold text-slate-700">{label}</span>
        <span className="text-slate-400 text-xs font-medium">{current} / {total}</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden relative">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full absolute left-0 top-0 ${gradientClass}`}
        />
      </div>
    </div>
  );
};

export const ScoreBreakdown: React.FC = () => {
  const items = [
    { label: "Emergency Funds", current: 0, total: 20 },
    { label: "Liquidity", current: 11, total: 20 },
    { label: "Investments", current: 20, total: 20 },
    { label: "Health Insurance", current: 20, total: 20 },
    { label: "Life Insurance", current: 7, total: 20 },
    { label: "Savings", current: 16, total: 20 },
  ];

  return (
    <div className="w-full mt-4">
      <h3 className="text-lg font-medium text-slate-700 mb-6">Your score breakdown</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
        {items.map((item, idx) => (
           <ScoreItem key={idx} {...item} />
        ))}
      </div>
    </div>
  );
};
