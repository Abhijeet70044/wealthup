import React, { useState } from 'react';
import { Lock, Zap, ChevronRight } from 'lucide-react';

export const Roadmap: React.FC = () => {
  const [savings, setSavings] = useState("500");

  return (
    <div className="w-full">
      <h2 className="text-xl md:text-2xl font-semibold text-slate-800 mb-8">
        Your personalized roadmap to <span className="font-bold text-slate-900">70+ WealthUp</span> score
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Step 1: Active */}
        <div className="bg-white rounded-2xl border border-blue-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-6 relative overflow-hidden flex flex-col h-full transform transition-transform hover:scale-[1.01]">
          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-red-50 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border border-red-100">Step 1: Critical</span>
            </div>
            
            <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">Build your safety net (Emergency fund)</h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Ankit, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months.
            </p>
            
            {/* Input Section */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
                <span>I can commit to saving</span>
                <div className="relative inline-block w-24">
                   <div className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-xs">₹</div>
                   <input 
                     type="text" 
                     value={savings}
                     onChange={(e) => setSavings(e.target.value)}
                     className="w-full pl-5 pr-2 py-1 bg-blue-50/50 border border-blue-200 text-blue-700 font-bold rounded text-center focus:outline-none focus:ring-2 focus:ring-blue-500/20" 
                   />
                </div>
                <span>monthly</span>
              </div>
              
              <div className="flex gap-2 flex-wrap">
                {['500', '1,000', '5,000', '6,000'].map((amt) => (
                  <button 
                    key={amt} 
                    onClick={() => setSavings(amt.replace(',', ''))}
                    className={`px-3 py-1.5 border rounded-md text-[11px] font-medium transition-all ${
                      savings === amt.replace(',', '') 
                        ? 'bg-slate-800 text-white border-slate-800 shadow-sm' 
                        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
                 <button 
                    className="px-3 py-1.5 border border-dashed border-slate-300 rounded-md text-[11px] text-slate-400 font-medium hover:border-slate-400 hover:text-slate-500 bg-white"
                  >
                    ₹ Enter amount
                  </button>
              </div>
            </div>

            {/* Funds */}
            <div className="mb-6">
               <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Recommended Funds (Top performers)</div>
               <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                 {/* Fund 1 */}
                 <div className="flex-shrink-0 w-44 border border-slate-100 rounded-xl p-3 bg-white shadow-sm flex items-center gap-3 transition-colors hover:border-blue-100 cursor-pointer">
                    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-red-600 font-bold text-xs shrink-0 border border-red-100">
                      <img src="https://ui-avatars.com/api/?name=HDFC&background=fef2f2&color=dc2626&size=32" alt="HDFC" className="rounded-lg w-full h-full opacity-80" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-slate-800 truncate">HDFC Mid-Cap Fund</div>
                      <div className="text-[9px] text-green-600 font-bold mt-0.5">26.6% (3Y)</div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-slate-300 ml-auto shrink-0" />
                 </div>
                 
                 {/* Fund 2 */}
                 <div className="flex-shrink-0 w-44 border border-slate-100 rounded-xl p-3 bg-white shadow-sm flex items-center gap-3 transition-colors hover:border-blue-100 cursor-pointer">
                    <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 font-bold text-xs shrink-0 border border-orange-100">
                      <img src="https://ui-avatars.com/api/?name=Bandhan&background=fff7ed&color=ea580c&size=32" alt="Bandhan" className="rounded-lg w-full h-full opacity-80" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-slate-800 truncate">Bandhan Small Cap</div>
                      <div className="text-[9px] text-green-600 font-bold mt-0.5">32% (3Y)</div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-slate-300 ml-auto shrink-0" />
                 </div>
               </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="mt-auto pt-4 border-t border-slate-50">
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-3 shadow-[0_4px_14px_rgba(37,99,235,0.3)] transition-all hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] active:scale-[0.98]">
              Start Investing Today
              <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded-full font-bold backdrop-blur-sm">+20 pts</span>
            </button>
            <div className="mt-3 flex items-center justify-center text-[10px] text-slate-400 gap-1.5 font-medium">
              <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-slate-600 font-bold">Express setup:</span> Complete in under 3 minutes
            </div>
          </div>
        </div>

        {/* Step 2: Locked */}
        <div className="bg-slate-50/80 rounded-2xl border border-slate-200 p-6 flex flex-col h-full relative group">
          <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] rounded-2xl z-10 pointer-events-none group-hover:backdrop-blur-none transition-all duration-300"></div>
          
          <div className="relative z-0 flex-1">
             <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Step 2</div>
             <h3 className="text-lg font-bold text-slate-700 mb-2">Optimize investments</h3>
             <p className="text-xs text-slate-500 mb-4 leading-relaxed line-clamp-3">
               Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies.
             </p>
          </div>
          
          <div className="relative z-0 mt-auto pt-4">
             <button disabled className="w-full bg-slate-200 text-slate-400 font-medium py-3 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed">
               Begin Investing
               <span className="bg-slate-300 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">+12 pts</span>
             </button>
             <div className="mt-3 flex items-center justify-center text-[10px] text-slate-400 gap-1.5 font-medium">
               <Lock className="w-3 h-3" />
               Complete step 1 (critical) to unlock
             </div>
          </div>
        </div>

        {/* Step 3: Locked */}
        <div className="bg-slate-50/80 rounded-2xl border border-slate-200 p-6 flex flex-col h-full relative group">
           <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] rounded-2xl z-10 pointer-events-none group-hover:backdrop-blur-none transition-all duration-300"></div>
           
           <div className="relative z-0 flex-1">
             <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Step 3</div>
             <h3 className="text-lg font-bold text-slate-700 mb-2">Maximize growth</h3>
             <p className="text-xs text-slate-500 mb-4 leading-relaxed line-clamp-3">
               Accelerate your financial future by reviewing advanced growth options and retirement planning.
             </p>
           </div>
           
           <div className="relative z-0 mt-auto pt-4">
             <button disabled className="w-full bg-slate-200 text-slate-400 font-medium py-3 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed">
               Analyse your Mutual Funds
               <span className="bg-slate-300 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">+8 pts</span>
             </button>
             <div className="mt-3 flex items-center justify-center text-[10px] text-slate-400 gap-1.5 font-medium">
               <Lock className="w-3 h-3" />
               Complete step 1 (critical) to unlock
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};
