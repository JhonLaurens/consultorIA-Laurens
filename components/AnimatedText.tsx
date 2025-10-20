
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface AnimatedTextProps {
  text: string;
  className?: string;
  stagger?: number;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className, stagger = 0.03 }) => {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (el) {
      const chars = el.innerText.split('');
      el.innerHTML = chars.map(char => `<span class="inline-block opacity-0">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
      
      gsap.fromTo(el.children, 
        { y: 20, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: stagger, 
          duration: 0.5, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
          }
        }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, stagger]);

  return <h1 ref={textRef} className={className}>{text}</h1>;
};

export default AnimatedText;
