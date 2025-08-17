// "use client";

// import React, { useRef } from 'react';
// import { motion, useScroll, useTransform } from 'framer-motion';
// import ThemeExplorer from '@/components/HeropageComponents/ThemeExplorer';

// const TextRevealSection = () => {
//   const targetRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: targetRef,
//     offset: ["start start", "end end"]
//   });

//   // Video-perfect timings:
//   // 1. Text reveals from 0% to 25% of the scroll
//   const clipPath = useTransform(scrollYProgress, [0, 0.25], ["inset(48% 0 48% 0)", "inset(0% 0 0% 0)"]);
  
//   // 2. Text holds for a moment, then scales up from 40% to 70%
//   const scale = useTransform(scrollYProgress, [0.4, 0.7], [1, 15]);
  
//   // 3. Text fades out at the end of its scaling animation
//   const opacity = useTransform(scrollYProgress, [0.6, 0.7], [1, 0]);

//   // 4. The next section reveals itself as the text fades
//   const contentOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);
//   const contentY = useTransform(scrollYProgress, [0.6, 0.8], ["50px", "0px"]);

//   return (
//     <div ref={targetRef} className="relative h-[300vh] bg-gray-900">
//       <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        
//         {/* The content that gets revealed */}
//         <motion.div 
//           style={{ opacity: contentOpacity, y: contentY }}
//           className="absolute inset-0"
//         >
//           <ThemeExplorer />
//         </motion.div>

//         {/* The text that masks the content */}
//         <motion.div 
//           style={{ clipPath }}
//           className="absolute inset-0 flex items-center justify-center"
//         >
//           <motion.h2 
//             style={{ scale, opacity }}
//             className="text-6xl md:text-9xl font-black text-white text-center"
//           >
//             CHOOSE YOUR JOURNEY
//           </motion.h2>
//         </motion.div>

//       </div>
//     </div>
//   );
// };

// export default TextRevealSection;




// "use client";

// import React, { useRef } from 'react';
// import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
// import ThemeExplorer from './ThemeExplorer';

// const TextRevealSection = () => {
//   const targetRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: targetRef,
//     offset: ["start start", "end end"]
//   });

//   // Animate the side texts to fade out
//   const sideTextOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

//   // Animate the main text to scale up and fade out
//   const scale = useTransform(scrollYProgress, [0.2, 0.6], [1, 15]);
//   const centerTextOpacity = useTransform(scrollYProgress, [0.5, 0.6], [1, 0]);

//   // SMOOTHNESS FIX: Apply spring physics to the scale animation
//   const smoothScale = useSpring(scale, {
//     stiffness: 100,
//     damping: 30,
//     restDelta: 0.001
//   });

//   // Animate the ThemeExplorer section to reveal
//   const contentOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);
//   const contentY = useTransform(scrollYProgress, [0.6, 0.8], ["50px", "0px"]);

//   return (
//     <div ref={targetRef} className="relative h-[300vh] bg-gray-900">
//       <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        
//         {/* The content that gets revealed */}
//         <motion.div 
//           style={{ opacity: contentOpacity, y: contentY }}
//           className="absolute inset-0"
//         >
//           <ThemeExplorer />
//         </motion.div>

//         {/* The three texts */}
//         <motion.h2 
//           style={{ opacity: sideTextOpacity }}
//           className="absolute top-10 left-10 text-2xl md:text-4xl font-bold text-white/50"
//         >
//           Discover
//         </motion.h2>

//         <motion.h2 
//           style={{ scale: smoothScale, opacity: centerTextOpacity }}
//           className="text-6xl md:text-9xl font-black text-white text-center"
//         >
//           <span className='bg-[#0839A6]'>CHOOSE</span> YOUR JOURNEY
//         </motion.h2>

//         <motion.h2 
//           style={{ opacity: sideTextOpacity }}
//           className="absolute bottom-10 right-10 text-2xl md:text-4xl font-bold text-white/50"
//         >
//           Your India
//         </motion.h2>
        
//       </div>
//     </div>
//   );
// };

// export default TextRevealSection;


"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import ThemeExplorer from './ThemeExplorer';

const TextRevealSection = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Animate the side texts to fade out
  const sideTextOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Animate the main text to scale up and fade out
  const scale = useTransform(scrollYProgress, [0.2, 0.6], [1, 15]);
  const centerTextOpacity = useTransform(scrollYProgress, [0.5, 0.6], [1, 0]);

  // SMOOTHNESS FIX: Adjusted for an even smoother feel
  const smoothScale = useSpring(scale, {
    stiffness: 80,
    damping: 35,
    restDelta: 0.001
  });

  // Animate the ThemeExplorer section to reveal
  const contentOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.6, 0.8], ["50px", "0px"]);

  return (
    <div ref={targetRef} className="relative h-[300vh] bg-gray-900">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        
        {/* The content that gets revealed */}
        <motion.div 
          style={{ opacity: contentOpacity, y: contentY }}
          className="absolute inset-0"
        >
          <ThemeExplorer />
        </motion.div>

        {/* The three texts */}
        <motion.h2 
          style={{ opacity: sideTextOpacity }}
          className="absolute top-10 left-10 text-2xl md:text-4xl font-bold text-white/50"
        >
          Discover
        </motion.h2>

        <motion.h2 
          style={{ scale: smoothScale, opacity: centerTextOpacity }}
          className="text-6xl md:text-9xl font-black text-white text-center"
        >
         <span className='bg-[#0839A6]'> CHOOSE</span> YOUR JOURNEY
        </motion.h2>

        <motion.h2 
          style={{ opacity: sideTextOpacity }}
          className="absolute bottom-10 right-10 text-2xl md:text-4xl font-bold text-white/50"
        >
          Your India
        </motion.h2>
        
      </div>
    </div>
  );
};

export default TextRevealSection;
