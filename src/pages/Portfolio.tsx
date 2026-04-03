import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const categories = ['All', 'Weddings', 'Portraits', 'Events', 'Street', 'Creative'];

const portfolioItems = [
  { id: 1, title: 'Wedding Day', category: 'Weddings', image: 'https://picsum.photos/seed/wedding1/800/1000' },
  { id: 2, title: 'Studio Portrait', category: 'Portraits', image: 'https://picsum.photos/seed/portrait1/800/1000' },
  { id: 3, title: 'Street Life', category: 'Street', image: 'https://picsum.photos/seed/street1/800/1000' },
  { id: 4, title: 'Event Coverage', category: 'Events', image: 'https://picsum.photos/seed/event1/800/1000' },
  { id: 5, title: 'Fashion Shoot', category: 'Portraits', image: 'https://picsum.photos/seed/fashion1/800/1000' },
  { id: 6, title: 'Nature Moments', category: 'Creative', image: 'https://picsum.photos/seed/nature1/800/1000' },
  { id: 7, title: 'Corporate Event', category: 'Events', image: 'https://picsum.photos/seed/event2/800/1000' },
  { id: 8, title: 'Bridal Portrait', category: 'Weddings', image: 'https://picsum.photos/seed/wedding2/800/1000' },
  { id: 9, title: 'Urban Exploration', category: 'Street', image: 'https://picsum.photos/seed/street2/800/1000' },
  { id: 10, title: 'Abstract Art', category: 'Creative', image: 'https://picsum.photos/seed/creative1/800/1000' },
  { id: 11, title: 'Family Session', category: 'Portraits', image: 'https://picsum.photos/seed/portrait2/800/1000' },
  { id: 12, title: 'Night Life', category: 'Street', image: 'https://picsum.photos/seed/street3/800/1000' },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4 block">
            Portfolio
          </span>
          <h1 className="text-5xl md:text-7xl font-sans font-medium tracking-tight text-black mb-8 leading-none">
            My Work
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            A curated selection of my best work across various categories. Each image tells a unique story.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all',
                activeCategory === category
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-white/60 text-xs uppercase tracking-widest mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-white text-2xl font-medium tracking-tight">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
