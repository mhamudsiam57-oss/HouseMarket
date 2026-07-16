import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const statItems = [
  { value: 500, suffix: '+', label: 'Properties Listed' },
  { value: 1200, suffix: '+', label: 'Happy Clients' },
  { value: 200, suffix: '+', label: 'Homes Sold' },
  { value: 15, suffix: '+', label: 'Cities Covered' }
];

function AnimatedNumber({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const incrementTime = (duration / end);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 50);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 40);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  return (
    <section id="stats" className="py-24 bg-[#111111] text-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {statItems.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col items-center text-center py-4 md:py-0 ${index !== 0 ? 'md:border-l md:border-white/10 md:pl-12' : ''}`}
            >
              <div className="text-5xl md:text-6xl font-black text-[#c9a84c] mb-2 tracking-tighter">
                <AnimatedNumber value={stat.value} />
                {stat.suffix}
              </div>
              <div className="text-white/60 font-semibold text-lg uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
