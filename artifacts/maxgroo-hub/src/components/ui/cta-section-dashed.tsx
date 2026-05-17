'use client';

import { cn } from '@/lib/utils';
import { Headset } from 'lucide-react';

interface CTASectionWithDashedBorderProps {
  heading?: string;
  highlightedText?: string;
  accentText?: string;
  primaryButtonLabel?: string;
  secondaryButtonLabel?: string;
  testimonial?: string;
  testimonialName?: string;
  testimonialRole?: string;
  className?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export default function CTASectionWithDashedBorder({
  heading = 'Scale your business with',
  highlightedText = '10 engineers',
  accentText = 'first month completely free',
  primaryButtonLabel = 'Start now',
  secondaryButtonLabel = 'Chat with us',
  testimonial = "This is the most reliable platform ever when it comes to building. Ten on ten recommended. I just can't stop thinking about what comes next with this tool.",
  testimonialName = 'Lynlyn small',
  testimonialRole = 'Full stack developer',
  className,
  onPrimaryClick,
  onSecondaryClick,
}: CTASectionWithDashedBorderProps) {
  return (
    <section
      className={cn(
        'relative z-20 mx-auto my-12 grid w-full max-w-6xl grid-cols-1 justify-start overflow-hidden bg-linear-to-br from-neutral-900 to-neutral-950 md:my-20 md:overflow-visible md:grid-cols-3 border border-neutral-800 rounded-xl',
        className,
      )}
    >
      <BorderLine position='top' />
      <BorderLine position='bottom' />
      <BorderLine position='left' />
      <BorderLine position='right' />

      <div className='p-8 md:col-span-2 md:p-10'>
        <h2 data-toc data-toc-depth="1" data-toc-title="Get Started" className='text-left text-xl font-medium tracking-tight text-neutral-200 md:text-3xl'>
          {heading}{' '}
          <span className='font-bold text-white'>
            {highlightedText}{' '}
          </span>
          and get
          <span className='font-bold text-indigo-500'>
            {' '}
            {accentText}
          </span>
          .
        </h2>

        <div className='flex flex-col items-start sm:flex-row sm:items-center sm:gap-4'>
          <button 
            onClick={onPrimaryClick}
            className='group mt-8 flex items-center space-x-2 rounded-lg bg-linear-to-b from-indigo-500 to-indigo-700 px-6 py-2.5 text-base text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset] cursor-pointer hover:opacity-90 transition-opacity'
          >
            <span>{primaryButtonLabel}</span>
          </button>

          <button 
            onClick={onSecondaryClick}
            className='group mt-8 flex items-center space-x-2 rounded-lg border border-neutral-800 px-6 py-2.5 text-base text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset] cursor-pointer hover:bg-neutral-900 transition-colors'
          >
            <span>{secondaryButtonLabel}</span>
            <Headset className='mt-0.5 h-4 w-4 stroke-[1.5px] text-white transition-transform duration-200 group-hover:translate-x-1' />
          </button>
        </div>
      </div>

      <div className='border-t border-dashed border-neutral-800 p-8 md:border-l md:border-t-0 md:p-10 bg-neutral-900/50'>
        <p className='text-base text-neutral-200 italic'>
          &ldquo;{testimonial}&rdquo;
        </p>
        <div className='mt-6 flex flex-col items-start gap-1 text-sm'>
          <p className='font-bold text-neutral-200'>
            {testimonialName}
          </p>
          <p className='text-neutral-400'>
            {testimonialRole}
          </p>
        </div>
      </div>
    </section>
  );
}

interface BorderLineProps {
  position: 'top' | 'bottom' | 'left' | 'right';
}

function BorderLine({ position }: BorderLineProps) {
  const isHorizontal = position === 'top' || position === 'bottom';

  return (
    <div
      className={cn(
        'absolute z-30',
        isHorizontal
          ? 'left-0 h-[var(--height)] w-full md:left-[calc(var(--offset)/2*-1)] md:w-[calc(100%+var(--offset))] bg-size-[var(--width)_var(--height)] [mask-image:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),linear-gradient(black,black)] [mask-composite:exclude] bg-[linear-gradient(to_right,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]'
          : 'top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)] bg-size-[var(--width)_var(--height)] [mask-image:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),linear-gradient(black,black)] [mask-composite:exclude] bg-[linear-gradient(to_bottom,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]',
        position === 'top' && 'top-0',
        position === 'bottom' && 'bottom-0 top-auto',
        position === 'left' && 'left-4',
        position === 'right' && 'left-auto right-4',
      )}
      style={
        {
          '--background': '#ffffff',
          '--color': 'rgba(0, 0, 0, 0.2)',
          '--color-dark': 'rgba(255, 255, 255, 0.2)',
          '--fade-stop': '90%',
          '--offset': isHorizontal ? '200px' : '80px',
          '--height': isHorizontal ? '1px' : '5px',
          '--width': isHorizontal ? '5px' : '1px',
        } as React.CSSProperties
      }
    />
  );
}
