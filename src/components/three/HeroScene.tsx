"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import TechSphere from "./TechSphere";

export default function HeroScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Stunning animated gradient glow fallback */}
        <div className="h-64 w-64 rounded-full bg-accent/10 blur-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto">
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-64 w-64 rounded-full bg-accent/15 blur-3xl animate-pulse" />
        </div>
      }>
        <Canvas camera={{ position: [0, 0, 5.5], fov: 60 }} className="w-full h-full">
          <TechSphere />
        </Canvas>
      </Suspense>
    </div>
  );
}
