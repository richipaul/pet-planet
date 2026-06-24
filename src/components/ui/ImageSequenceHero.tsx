'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

const FRAME_COUNT = 240;
const FRAME_PREFIX = '/assets/dog-sequence/ezgif-frame-';
const FRAME_SUFFIX = '.jpg';

export default function ImageSequenceHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new window.Image();
      const frameNumber = i.toString().padStart(3, '0');
      img.src = `${FRAME_PREFIX}${frameNumber}${FRAME_SUFFIX}`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setLoaded(true);
        }
      };
      
      imgArray.push(img);
    }
    
    setImages(imgArray);
  }, []);

  // Handle canvas drawing and resizing
  useEffect(() => {
    if (!loaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let currentFrameIndex = -1;

    const render = () => {
      // Get the target frame based on scroll progress
      const progress = smoothProgress.get();
      // Only animate over the first 80% of the scroll to let the dog settle at the end
      const animationProgress = Math.min(progress / 0.8, 1);
      
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(animationProgress * FRAME_COUNT)
      );

      // We only redraw if frame changes, or if resize happens (resize logic can be simpler)
      // Actually we should redraw on resize too, but requestAnimationFrame handles smooth updates.
      if (frameIndex !== currentFrameIndex || currentFrameIndex === -1) {
        currentFrameIndex = frameIndex;
        const img = images[currentFrameIndex];

        // Ensure canvas matches display size exactly for sharp rendering
        const displayWidth = window.innerWidth;
        const displayHeight = window.innerHeight;
        
        if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
          canvas.width = displayWidth;
          canvas.height = displayHeight;
        }

        // Draw image with "cover" behavior
        const imageRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        
        let drawWidth, drawHeight, drawX, drawY;

        if (canvasRatio > imageRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imageRatio;
          drawX = 0;
          drawY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imageRatio;
          drawHeight = canvas.height;
          drawX = (canvas.width - drawWidth) / 2;
          drawY = 0;
        }

        // Fill background with soft black to match the tone
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw the image
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

        // Apply a premium subtle vignette / glow over the canvas directly
        const gradient = ctx.createRadialGradient(
          canvas.width / 2, canvas.height / 2, 0,
          canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 1.5
        );
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.6)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, smoothProgress, images]);

  // Text animation: Fade in at start, fade out slowly as user scrolls 30% of the section.
  // Opacity: 1 at progress 0, 1 at progress 0.1, 0 at progress 0.3
  const textOpacity = useTransform(smoothProgress, [0, 0.1, 0.3], [1, 1, 0]);
  const textScale = useTransform(smoothProgress, [0, 0.3], [1, 1.05]);
  const textY = useTransform(smoothProgress, [0, 0.3], [0, -30]);

  return (
    <section ref={containerRef} className="relative h-[300vh] w-full bg-[#0a0a0a]">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Canvas for Image Sequence */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Loading State */}
        {!loaded && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0a0a0a]">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Premium Overlay Gradient (Soft black tone gradient with subtle glow) */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#050505] via-transparent to-[#0a0a0a]/50" />
        <div className="absolute inset-0 z-10 pointer-events-none mix-blend-overlay opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-light via-transparent to-transparent" />

        {/* Overlay Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative z-20 text-center px-4 max-w-5xl flex flex-col items-center"
        >
          <motion.div
            style={{ opacity: textOpacity, scale: textScale, y: textY }}
            className="flex flex-col items-center"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-[var(--font-heading)] leading-[1.1] text-white tracking-tight drop-shadow-2xl">
              The Ultimate Pet Store
            </h1>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: textOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 pointer-events-none"
        >
          <span className="text-white/60 text-[10px] font-medium tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-[26px] h-[42px] rounded-full border border-white/30 flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 14, 0], opacity: [1, 0.5, 1] }} 
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} 
              className="w-1 h-2 bg-white rounded-full" 
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
