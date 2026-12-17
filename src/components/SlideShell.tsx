import React from 'react';

interface SlideShellProps {
  theme: 'dark' | 'ivory' | 'light';
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const SlideShell: React.FC<SlideShellProps> = ({
  theme,
  children,
  className = '',
  id,
}) => {
  const themeStyles =
    theme === 'dark'
      ? 'bg-[#141210] text-[#FAF6F0] border-white/10'
      : theme === 'ivory'
      ? 'bg-[#FAF6F0] text-[#1C1917] border-[#E7E0D6]'
      : 'bg-[#FFFDF9] text-[#1C1917] border-[#E7E0D6]';

  return (
    <section
      id={id}
      className={`relative w-full max-w-[1280px] mx-auto rounded-2xl border shadow-[0_24px_70px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col justify-between min-h-[680px] lg:min-h-[720px] ${themeStyles} ${className}`}
    >
      {children}
    </section>
  );
};
