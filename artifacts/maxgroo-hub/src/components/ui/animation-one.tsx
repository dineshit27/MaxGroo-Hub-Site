import React from 'react';
import ScrollBaseAnimation from '@/components/ui/scroll-text-marque';
import GradientText from '@/components/ui/gradient-text';

function Animationone() {
  return (
    <>
      <div className='py-6 md:py-6 flex flex-col w-full overflow-hidden'>
        <ScrollBaseAnimation
          delay={500}
          baseVelocity={-1}
          className='font-bold tracking-[-0.07em] leading-[90%] text-6xl md:text-8xl'
        >
          <GradientText
            text="Our work that Speak 'n' Spark"
            neon={false}
            gradient="linear-gradient(90deg, #6366f1 0%, #a855f7 50%, #6366f1 100%)"
          />
        </ScrollBaseAnimation>
        <ScrollBaseAnimation
          delay={500}
          baseVelocity={1}
          className='font-bold tracking-[-0.07em] leading-[90%] text-6xl md:text-8xl mt-4 max-md:mt-2'
        >
          <GradientText
            text="#GrowWithMG"
            neon={false}
            gradient="linear-gradient(90deg, #06b6d4 0%, #6366f1 50%, #06b6d4 100%)"
          />
        </ScrollBaseAnimation>
      </div>
    </>
  );
}

export default Animationone;