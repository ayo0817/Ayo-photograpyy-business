import { motion } from 'motion/react';
import { Camera, Heart, Star, Zap, Award, Instagram, Mail } from 'lucide-react';

const stats = [
  { label: 'Years Experience', value: '5+' },
  { label: 'Projects Completed', value: '200+' },
  { label: 'Happy Clients', value: '150+' },
  { label: 'Awards Won', value: '12' },
];

export default function About() {
  return (
    <div className="pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4 block">
              About Me
            </span>
            <h1 className="text-5xl md:text-7xl font-sans font-medium tracking-tight text-black mb-8 leading-none">
              Hi, I'm Ayo Adeagbo.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8 font-light italic">
              "Photography is the only language that can be understood anywhere in the world."
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              My journey behind the lens started with a simple curiosity about how light interacts with the world. Over the years, that curiosity has evolved into a deep passion for storytelling. Based in Ibadan, I've had the privilege of capturing countless stories across Nigeria.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://instagram.com/_that3a.y"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-black font-medium hover:opacity-70 transition-opacity"
              >
                <Instagram className="w-5 h-5" />
                <span>@_that3a.y</span>
              </a>
              <a
                href="mailto:ayo2adeagbo@gmail.com"
                className="flex items-center gap-2 text-black font-medium hover:opacity-70 transition-opacity"
              >
                <Mail className="w-5 h-5" />
                <span>ayo2adeagbo@gmail.com</span>
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <img
              src="https://picsum.photos/seed/ayo-portrait/800/1000"
              alt="Ayo Adeagbo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32 border-y border-gray-100 py-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <h3 className="text-4xl md:text-5xl font-sans font-medium text-black mb-2">
                {stat.value}
              </h3>
              <p className="text-sm uppercase tracking-widest text-gray-400 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Style & Approach */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-10 bg-gray-50 rounded-[2rem] flex flex-col gap-6"
          >
            <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-medium">Cinematic Style</h3>
            <p className="text-gray-600 leading-relaxed">
              I focus on dramatic lighting and composition to create images that feel like scenes from a movie. Every frame is carefully crafted to evoke emotion.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="p-10 bg-gray-50 rounded-[2rem] flex flex-col gap-6"
          >
            <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-medium">Documentary Approach</h3>
            <p className="text-gray-600 leading-relaxed">
              I believe the best moments are the ones that happen naturally. I capture the raw, unscripted emotions that make your story truly yours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="p-10 bg-gray-50 rounded-[2rem] flex flex-col gap-6"
          >
            <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-medium">Lifestyle Focus</h3>
            <p className="text-gray-600 leading-relaxed">
              Whether it's a portrait or an event, I aim to capture the essence of your lifestyle and personality in every shot.
            </p>
          </motion.div>
        </div>

        {/* Experience Section */}
        <div className="bg-black text-white rounded-[3rem] p-12 md:p-24 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
            <img
              src="https://picsum.photos/seed/experience/800/1000"
              alt="Experience Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 block">
              Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight mb-8">
              A decade of capturing memories.
            </h2>
            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-medium mb-2">2020 - Present</h4>
                <p className="text-gray-400">Lead Photographer at Ayo Adeagbo Studios, focusing on high-end weddings and commercial portraits.</p>
              </div>
              <div>
                <h4 className="text-xl font-medium mb-2">2017 - 2020</h4>
                <p className="text-gray-400">Freelance Event Photographer, covering major corporate events and festivals across Nigeria.</p>
              </div>
              <div>
                <h4 className="text-xl font-medium mb-2">2015 - 2017</h4>
                <p className="text-gray-400">Assistant Photographer at a prominent Ibadan studio, learning the craft from industry veterans.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
