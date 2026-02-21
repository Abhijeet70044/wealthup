import { BadgeCheck } from 'lucide-react';
import { Gauge } from './components/Gauge';
import { ScoreBreakdown } from './components/ScoreBreakdown';
import { Roadmap } from './components/Roadmap';

export function App() {
  return (
    <div className="min-h-screen bg-[#f0f4f8] p-4 md:p-8 font-sans text-slate-800 flex justify-center">
      <div className="max-w-[1100px] w-full space-y-8">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3">
            {/* Logo */}
            <div className="flex items-center gap-1 mb-4">
               <div className="text-2xl font-bold tracking-tighter text-slate-700 flex items-center">
                 <span className="text-sky-500 font-extrabold tracking-tight">wealth</span>
                 <span className="text-slate-700 font-light">up</span>
               </div>
            </div>
            
            <h1 className="text-3xl md:text-[2.5rem] leading-tight font-medium text-slate-600">
              Good Morning, <span className="font-bold text-slate-900">Ankit!</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 font-light">
              At <span className="font-bold text-slate-800">28</span>, your income is strong, but your wealth efficiency is lagging.
            </p>
          </div>
          
          <div className="bg-green-50 text-green-700 px-5 py-2.5 rounded-full flex items-center gap-2 text-sm font-bold shadow-sm border border-green-100 self-start mt-2">
            <BadgeCheck className="w-5 h-5 fill-green-500 text-white" />
            Verified Analysis
          </div>
        </header>

        {/* Dashboard Card */}
        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-white p-8 md:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column: Gauge */}
            <div className="lg:col-span-5 flex flex-col items-center justify-start pt-4 lg:border-r border-slate-100 lg:pr-12">
              <Gauge score={43} />
            </div>

            {/* Right Column: Stats & Breakdown */}
            <div className="lg:col-span-7 flex flex-col gap-10">
              
              {/* Financial Independence Age */}
              <div>
                <h3 className="text-lg font-medium text-slate-700 mb-5">Financial independence age</h3>
                <div className="flex flex-col md:flex-row gap-0 rounded-2xl overflow-visible relative shadow-sm h-[140px]">
                  
                  {/* Current Trajectory */}
                  <div className="flex-1 bg-slate-50/80 border border-slate-100 p-4 flex flex-col items-center justify-center relative z-0 md:rounded-l-2xl md:rounded-r-none rounded-t-2xl md:border-r-0 h-full">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Current Trajectory</div>
                    <div className="text-5xl font-bold text-slate-800 tracking-tight leading-none">65</div>
                    <div className="text-[10px] font-medium text-slate-400 text-center mt-2 px-2 leading-tight">
                      Based on current savings you have
                    </div>
                  </div>

                  {/* Badge in middle - positioned absolutely overlapping the border */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                    <div className="bg-[#4ade80] text-white text-[10px] font-extrabold px-3 py-1 rounded shadow-lg whitespace-nowrap flex items-center gap-1 ring-4 ring-white transform rotate-[-2deg]">
                      <span className="text-yellow-100 text-[10px]">✦</span> 27 years sooner !
                    </div>
                  </div>

                  {/* Your Potential */}
                  <div className="flex-1 bg-blue-50/50 border border-blue-100 p-4 flex flex-col items-center justify-center z-0 md:rounded-r-2xl md:rounded-l-none rounded-b-2xl h-full relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-blue-100 rounded-full blur-2xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
                    <div className="text-[10px] font-bold text-blue-500 uppercase tracking-wide mb-1 relative z-10">Your Potential</div>
                    <div className="text-5xl font-bold text-blue-600 tracking-tight leading-none relative z-10">38</div>
                    <div className="text-[10px] font-medium text-slate-400 text-center mt-2 px-2 leading-tight relative z-10">
                      By following our personalized roadmap
                    </div>
                  </div>

                </div>
              </div>

              {/* Score Breakdown */}
              <ScoreBreakdown />

            </div>
          </div>
        </div>

        {/* Roadmap Section */}
        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-white p-8 md:p-12">
           <Roadmap />
        </div>

      </div>
    </div>
  );
}
