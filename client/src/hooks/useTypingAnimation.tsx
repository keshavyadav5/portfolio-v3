import { useState, useEffect } from 'react';

export const useTypingAnimation = (texts: string[], delay: number = 200) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    const currentText = texts[currentTextIndex];
    
    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentText.substring(0, currentCharIndex - 1));
        setCurrentCharIndex(prev => prev - 1);
      } else {
        setDisplayText(currentText.substring(0, currentCharIndex + 1));
        setCurrentCharIndex(prev => prev + 1);
      }
    }, isDeleting ? 100 : delay);

    // Check if we've finished typing the current text
    if (!isDeleting && currentCharIndex === currentText.length) {
      setTimeout(() => setIsDeleting(true), 2000);
    }
    // Check if we've finished deleting
    else if (isDeleting && currentCharIndex === 0) {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [currentCharIndex, isDeleting, currentTextIndex, texts, delay]);

  return displayText;
};
