import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Star, Users, Calendar, Heart } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const featuredWork = [
  { id: 1, title: 'Wedding Day', category: 'Weddings', image: 'https://picsum.photos/seed/wedding1/800/1000' },
  { id: 2, title: 'Studio Portrait', category: 'Portraits', image: 'https://picsum.photos/seed/portrait1/800/1000' },
  { id: 3, title: 'Street Life', category: 'Street', image: 'https://picsum.photos/seed/street1/800/1000' },
  { id: 4, title: 'Event Coverage', category: 'Events', image: 'https://picsum.photos/seed/event1/800/1000' },
  { id: 5, title: 'Fashion Shoot', category: 'Portraits', image: 'https://picsum.photos/seed/fashion1/800/1000' },
  { id: 6, title: 'Nature Moments', category: 'Creative', image: 'https://picsum.photos/seed/nature1/800/1000' },
];

const services = [
  { title: 'Weddings', icon: Heart, description: 'Capturing the love and joy of your special day with a cinematic touch.' },
  { title: 'Portraits', icon: Users, description: 'Professional headshots and lifestyle portraits that tell your story.' },
  { title: 'Events', icon: Calendar, description: 'Comprehensive coverage for corporate events, parties, and more.' },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img
            src="https://picsum.photos/seed/hero/1920/1080"
            alt="Hero Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-8xl font-sans font-medium text-white tracking-tighter leading-none mb-8"
          >
            CAPTURING MOMENTS <br /> THAT MATTER
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-lg md:text-xl text-white/80 font-sans font-light tracking-wide mb-12 max-w-2xl mx-auto"
          >
            Professional photography that tells your unique story through a cinematic and documentary lens.
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/contact"
              className="bg-white text-black px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-200 transition-all flex items-center gap-2 group"
            >
              Book a Session
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/portfolio"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-medium text-lg hover:bg-white/20 transition-all"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4 block">
              The Vision
            </span>
            <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight text-black mb-8 leading-tight">
              Photography is more than just a click. It's a memory preserved forever.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Based in Ibadan, I specialize in capturing the raw, authentic moments that define our lives. Whether it's the quiet anticipation before a wedding, the confidence in a professional portrait, or the vibrant energy of a street scene, my goal is to tell your story with honesty and artistry.
            </p>
            <Link
              to="/about"
              className="text-black font-medium flex items-center gap-2 hover:gap-4 transition-all"
            >
              Read my story <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://picsum.photos/seed/ayo-intro/800/1000"
              alt="Ayo Adeagbo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-32 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4 block">
                Portfolio
              </span>
              <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight text-black">
                Featured Work
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-black/80 transition-all"
            >
              View All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredWork.map((work, index) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-200"
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-white/60 text-xs uppercase tracking-widest mb-2">
                    {work.category}
                  </span>
                  <h3 className="text-white text-2xl font-medium tracking-tight">
                    {work.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4 block">
              Services
            </span>
            <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight text-black mb-6">
              What I Offer
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Tailored photography experiences designed to capture your most important moments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-gray-50 transition-colors group"
              >
                <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-medium mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-black rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
              <img
                src="https://picsum.photos/seed/cta-bg/1920/1080"
                alt="CTA Background"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-sans font-medium text-white tracking-tight mb-8">
                Let's capture your story together.
              </h2>
              <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12">
                Ready to book a session or have a question? I'd love to hear from you.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-medium text-lg hover:bg-gray-200 transition-all group"
              >
                Get in Touch
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
