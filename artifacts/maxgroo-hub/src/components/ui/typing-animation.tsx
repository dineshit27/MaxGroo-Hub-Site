"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypingAnimationProps {
  words: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDelay?: number;
  loop?: boolean;
  className?: string;
}

export function TypingAnimation({
  words,
  typeSpeed = 100,
  deleteSpeed = 50,
  pauseDelay = 2000,
  loop = true,
  className,
}: TypingAnimationProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];
    let timeout: NodeJS.Timeout;

    if (isDeleting) {
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(word.substring(0, currentText.length - 1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
        if (loop) {
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        } else if (currentWordIndex < words.length - 1) {
          setCurrentWordIndex((prev) => prev + 1);
        }
      }
    } else {
      if (currentText.length < word.length) {
        timeout = setTimeout(() => {
          setCurrentText(word.substring(0, currentText.length + 1));
        }, typeSpeed);
      } else {
        if (loop || currentWordIndex < words.length - 1) {
          timeout = setTimeout(() => {
            setIsDeleting(true);
          }, pauseDelay);
        }
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex, words, typeSpeed, deleteSpeed, pauseDelay, loop]);

  return (
    <span className={cn("font-mono font-bold", className)}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}
