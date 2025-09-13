import React, { useState } from 'react';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export default function Tooltip({ content, children, position = 'top' }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  const arrowClasses = {
    top: 'top-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-t-slate-800 border-b-0',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-b-slate-800 border-t-0',
    left: 'left-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-l-slate-800 border-r-0',
    right: 'right-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-r-slate-800 border-l-0'
  };

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div 
          className={`
            absolute z-50 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg
            whitespace-nowrap max-w-xs transition-all duration-200 ease-in-out
            ${positionClasses[position]}
          `}
        >
          {content}
          <div 
            className={`
              absolute w-0 h-0 border-4 border-solid
              ${arrowClasses[position]}
            `}
          />
        </div>
      )}
    </div>
  );
}