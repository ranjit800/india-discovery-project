// "use client";

// import React, { useRef } from 'react';
// import { motion, useScroll, useTransform } from 'framer-motion';

// const destinations = [
//   {
//     name: "Royal Forts",
//     image: "https://images.unsplash.com/photo-1603787039137-7539f9b23136?q=80&w=1974&auto=format&fit=crop"
//   },
//   {
//     name: "Serene Beaches",
//     image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=1932&auto=format&fit=crop"
//   },
//   {
//     name: "Mighty Mountains",
//     image: "https://images.unsplash.com/photo-1616527963337-01f2b87f426d?q=80&w=2070&auto=format&fit=crop"
//   },
//   {
//     name: "Spiritual Temples",
//     image: "https://images.unsplash.com/photo-1588285112399-671c4c830a28?q=80&w=2070&auto=format&fit=crop"
//   },
//   {
//     name: "Lush Backwaters",
//     image: "https://images.unsplash.com/photo-1602216056096-3b404624ff5a?q=80&w=2070&auto=format&fit=crop"
//   }
// ];

// const Card = ({ destination }) => {
//   return (
//     <div 
//       className="relative h-96 w-80 rounded-2xl overflow-hidden flex-shrink-0"
//       style={{
//         backgroundImage: `url(${destination.image})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center'
//       }}
//     >
//       <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
//       <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-white">
//         {destination.name}
//       </h3>
//     </div>
//   );
// };

// const HorizontalScrollSection = () => {
//   const targetRef = useRef(null);
//   const { scrollYProgress } = useScroll({ target: targetRef });
//   const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

//   return (
//     <section ref={targetRef} className="relative h-[300vh] bg-gray-900">
//       <div className="sticky top-0 h-screen flex items-center overflow-hidden">
//         <motion.div style={{ x }} className="flex gap-8">
//           {destinations.map((dest, index) => (
//             <Card destination={dest} key={index} />
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HorizontalScrollSection;




// "use client";

// import React, { useRef } from 'react';
// import { motion, useScroll, useTransform } from 'framer-motion';

// const destinations = [
//   {
//     name: "Royal Forts",
//     image: "https://plus.unsplash.com/premium_photo-1697729582875-7c1370666902?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//   },
//   {
//     name: "Serene Beaches",
//     image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=1932&auto=format&fit=crop"
//   },
//   {
//     name: "Mighty Mountains",
//     image: "https://images.unsplash.com/photo-1496162963310-1180604b1e53?q=80&w=1181&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//   },
//   {
//     name: "Spiritual Temples",
//     image: "https://images.unsplash.com/photo-1672068566074-164964f599d0?q=80&w=1310&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//   },
//   {
//     name: "Lush Backwaters",
//     image: "https://cdn.pixabay.com/photo/2013/07/19/17/38/kerala-165347_1280.jpg"
//   },
//   {
//     name: "Bustling Cities",
//     image: "https://images.unsplash.com/photo-1562322143-066a438a0113?q=80&w=1974&auto=format&fit=crop"
//   }
// ];

// const Card = ({ destination, scrollYProgress }) => {
//   const y = useTransform(scrollYProgress, [0, 1], [-300, 300]);

//   return (
//     <div className="relative w-[80vw] h-[70vh] rounded-2xl overflow-hidden flex-shrink-0">
//       <motion.div
//         className="absolute inset-0"
//         style={{
//           backgroundImage: `url(${destination.image})`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           y: y
//         }}
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
//       <h3 className="absolute bottom-8 left-8 text-4xl font-bold text-white">
//         {destination.name}
//       </h3>
//     </div>
//   );
// };

// const HorizontalScrollSection = () => {
//   const targetRef = useRef(null);
//   const { scrollYProgress } = useScroll({ 
//     target: targetRef,
//     offset: ["start end", "end start"]
//   });
  
//   const x = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "-84%"]);

//   return (
//     <section ref={targetRef} className="relative h-[400vh] bg-gray-900">
//       <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
//         <div className="absolute top-1/2 -translate-y-1/2 left-10 md:left-20 z-10 w-1/3">
//             <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
//               Destinations
//             </h2>
//             <p className="text-xl text-gray-400">
//               That Tell a Story
//             </p>
//         </div>

//         <motion.div style={{ x }} className="flex gap-8 pl-[35vw]">
//           {destinations.map((dest, index) => (
//             <Card destination={dest} key={index} scrollYProgress={scrollYProgress} />
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HorizontalScrollSection;



"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const destinations = [
  {
    name: "Royal Forts",
    image: "https://plus.unsplash.com/premium_photo-1697729582875-7c1370666902?q=80&w=1170&auto=format=fit=crop&ixlib-rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "Serene Beaches",
    image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=1932&auto=format=fit=crop"
  },
  {
    name: "Mighty Mountains",
    image: "https://images.unsplash.com/photo-1496162963310-1180604b1e53?q=80&w=1181&auto=format=fit=crop&ixlib-rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "Spiritual Temples",
    image: "https://images.unsplash.com/photo-1672068566074-164964f599d0?q=80&w=1310&auto=format=fit=crop&ixlib-rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "Lush Backwaters",
    image: "https://cdn.pixabay.com/photo/2013/07/19/17/38/kerala-165347_1280.jpg"
  },
  {
    name: "Bustling Cities",
    image: "https://images.unsplash.com/photo-1562322143-066a438a0113?q=80&w=1974&auto=format=fit=crop"
  }
];

const Card = ({ destination }) => {
  return (
    <div 
      className="relative w-[85vw] md:w-[55vw] h-[70vh] rounded-2xl overflow-hidden flex-shrink-0"
      style={{
        backgroundImage: `url(${destination.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      <h3 className="absolute bottom-8 left-8 text-4xl font-bold text-white">
        {destination.name}
      </h3>
    </div>
  );
};

const HorizontalScrollSection = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ 
    target: targetRef,
    offset: ["start end", "end start"]
  });
  
  // TIMING FIX: Animation now happens between 20% and 85% of the scroll
  // This leaves a longer pause at the end to view the final card.
  const x = useTransform(scrollYProgress, [0.2, 0.85], ["0%", "-82%"]);

  return (
    <div className="bg-gray-900 text-white py-16 ">
      <div className="max-w-7xl mx-auto px-4 text-center mb-12">
        <h2 className="text-5xl md:text-7xl font-bold mb-2">
          Destinations
        </h2>
        <p className="text-xl text-gray-400">
          That Tell a Story
        </p>
      </div>
      <section ref={targetRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-8 pl-24">
            {destinations.map((dest, index) => (
              <Card destination={dest} key={index} />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HorizontalScrollSection;
