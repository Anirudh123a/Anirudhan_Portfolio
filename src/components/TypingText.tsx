import { useState, useEffect } from 'react';

interface TypingTextProps {
  texts: string[];
  typingSpeed?: number;
  erasingSpeed?: number;
  delayBetween?: number;
}

export default function TypingText({
  texts,
  typingSpeed = 100,
  erasingSpeed = 50,
  delayBetween = 2000,
}: TypingTextProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    const fullText = texts[currentTextIndex];

    if (!isDeleting && displayedText === fullText) {
      // Delay before starting deletion
      timer = setTimeout(() => setIsDeleting(true), delayBetween);
    } else if (isDeleting && displayedText === '') {
      // Move to next title
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    } else if (isDeleting) {
      // Erasing characters
      timer = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
      }, erasingSpeed);
    } else {
      // Typing characters
      timer = setTimeout(() => {
        setDisplayedText((prev) => fullText.slice(0, prev.length + 1));
      }, typingSpeed);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [displayedText, isDeleting, currentTextIndex, texts, typingSpeed, erasingSpeed, delayBetween]);

  return (
    <span className="relative font-mono font-bold text-blue-500 dark:text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
      {displayedText}
      <span className="animate-pulse bg-blue-500 dark:bg-blue-400 ml-1 inline-block h-6 w-[3px] align-middle" />
    </span>
  );
}
