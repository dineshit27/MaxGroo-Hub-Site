'use client'

import React, { Suspense, useState, useEffect } from 'react'
import Spline from '@splinetool/react-spline'

interface SplineSceneProps {
  scene: string
  className?: string
}

function WebGLFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-neutral-900/10 rounded-xl border border-neutral-800 p-6 text-center">
      <p className="text-sm text-neutral-500 font-medium">
        3D preview not available on this device.
      </p>
    </div>
  );
}

class SplineErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <WebGLFallback />;
    }
    return this.props.children;
  }
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      setWebglAvailable(
        !!(window.WebGLRenderingContext && 
          (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
      );
    } catch (e) {
      setWebglAvailable(false);
    }
  }, []);

  if (webglAvailable === false) {
    return <WebGLFallback />;
  }

  return (
    <SplineErrorBoundary>
      <Suspense 
        fallback={
          <div className="w-full h-full flex items-center justify-center bg-neutral-900/10 rounded-xl border border-neutral-800">
            <div className="flex flex-col items-center gap-2">
              <div className="size-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm text-neutral-500 font-medium">Loading 3D Scene...</p>
            </div>
          </div>
        }
      >
        <Spline
          scene={scene}
          className={className}
          style={{ minHeight: '300px' }}
        />
      </Suspense>
    </SplineErrorBoundary>
  )
}
