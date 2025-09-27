"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RefreshCw } from "lucide-react";
import type { AnimationStyle } from "@/lib/types";

const TICK_INTERVAL = 50; // ms

const scriptToScenes = (script: string, wpm: number) => {
  const MS_PER_WORD = 60000 / wpm;
  const sentences = script.match(/[^.!?]+[.!?]+/g) || [script];
  let wordCounter = 0;
  return sentences.map((sentence, sceneIndex) => {
    const words = sentence.trim().split(/\s+/).filter(w => w.length > 0);
    const sceneWords = words.map((word, wordIndex) => {
      const startTime = (wordCounter + wordIndex) * MS_PER_WORD;
      const endTime = startTime + MS_PER_WORD;
      return {
        word,
        id: `s${sceneIndex}-w${wordIndex}`,
        startTime,
        endTime,
      };
    });
    const sceneStartTime = wordCounter * MS_PER_WORD;
    wordCounter += words.length;
    const sceneEndTime = wordCounter * MS_PER_WORD;
    return {
      id: `scene-${sceneIndex}`,
      text: sentence,
      words: sceneWords,
      startTime: sceneStartTime,
      endTime: sceneEndTime,
      duration: sceneEndTime - sceneStartTime,
    };
  });
};

const wordAnimationVariants = {
  highlight: {
    inactive: { color: '#AAAAAA', opacity: 0.7, scale: 1 },
    active: { color: '#FFFFFF', opacity: 1, scale: 1 },
  },
  fadeIn: {
    inactive: { opacity: 0.5 },
    active: { opacity: 1 },
  },
  popUp: {
    inactive: { scale: 1, opacity: 0.7 },
    active: { scale: 1.1, opacity: 1 },
  }
};


export function VideoPreview({ script, animationStyle = 'highlight', wpm = 150 }: { script: string, animationStyle?: AnimationStyle, wpm?: number }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const scenes = useMemo(() => scriptToScenes(script, wpm), [script, wpm]);
  const totalDuration = useMemo(() => scenes.length > 0 ? scenes[scenes.length - 1].endTime : 0, [scenes]);

  const activeScene = useMemo(() => {
    return scenes.find(scene => currentTime >= scene.startTime && currentTime < scene.endTime);
  }, [scenes, currentTime]);
  
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsPlaying(false);
    setCurrentTime(0);
      
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [script, wpm]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime(prevTime => {
          const newTime = prevTime + TICK_INTERVAL;
          if (newTime >= totalDuration) {
            setIsPlaying(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return totalDuration;
          }
          return newTime;
        });
      }, TICK_INTERVAL);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, totalDuration]);


  const togglePlayPause = () => {
    if (currentTime >= totalDuration) {
        handleReplay();
    } else {
        setIsPlaying(prev => !prev);
    }
  };

  const handleReplay = () => {
    setCurrentTime(0);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden aspect-[9/16] relative flex items-center justify-center bg-black w-full max-w-sm mx-auto">
        <div className="absolute top-4 left-4 right-4 flex justify-center gap-2">
            <Button size="icon" variant="secondary" onClick={togglePlayPause}>
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>
            <Button size="icon" variant="secondary" onClick={handleReplay}>
                <RefreshCw className="h-5 w-5" />
            </Button>
        </div>

        <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
            <AnimatePresence>
                {activeScene && (
                    <motion.p
                        key={activeScene.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="text-white text-3xl font-bold text-center leading-snug font-headline" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}
                    >
                      {activeScene.words.map((word) => {
                        const isActive = currentTime >= word.startTime && currentTime < word.endTime;
                        return (
                        <motion.span 
                            key={word.id} 
                            className="transition-colors duration-200"
                            variants={wordAnimationVariants[animationStyle]}
                            animate={isActive ? 'active' : 'inactive'}
                            transition={{ duration: 0.2 }}
                        >
                            {word.word}{' '}
                        </motion.span>
                      )})}
                    </motion.p>
                )}
            </AnimatePresence>
        </div>

      </Card>
      
    </div>
  );
}
