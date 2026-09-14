'use client';

import React, { Suspense, lazy } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center bg-[#07090e]/60 backdrop-blur-md rounded-2xl border border-white/5 p-8 text-center">
          <div className="relative mb-4 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full border-2 border-red-500/20 border-t-red-600 animate-spin flex items-center justify-center">
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
            </div>
          </div>
          <h4 className="text-base font-bold text-white tracking-wide mb-1">UConnect</h4>
          <p className="text-xs text-zinc-400 font-medium">Preparing your campus...</p>
        </div>
      }
    >
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}

export default SplineScene;
