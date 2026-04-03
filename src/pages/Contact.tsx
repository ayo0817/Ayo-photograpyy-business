import { motion } from 'motion/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Mail, Phone, Instagram, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'ayo2adeagbo@gmail.com', href: 'mailto:ayo2adeagbo@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+234 (0) 800 000 0000', href: 'tel:+2348000000000' },
  { icon: Instagram, label: 'Instagram', value: '@_that3a.y', href: 'https://instagram.com/_that3a.y' },
  { icon: MapPin, label: 'Location', value: 'Ibadan, Nigeria', href: '#' },
];

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Portrait',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: '', email: '', phone: '', type: 'Portrait', message: '' });
  };

  return (
    <div className="pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4 block">
            Contact
          </span>
          <h1 className="text-5xl md:text-7xl font-sans font-medium tracking-tight text-black mb-8 leading-none">
            Let's Work Together
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Ready to book a session or have a question? Fill out the form below or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-12"
          >
            <div className="space-y-8">
              <h2 className="text-3xl font-medium mb-8">Get in touch directly</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="p-8 bg-gray-50 rounded-[2rem] flex flex-col gap-4 hover:bg-black hover:text-white transition-all group"
                  >
                    <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                      <info.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-1 group-hover:text-gray-500 transition-colors">
                        {info.label}
                      </p>
                      <p className="text-sm font-medium">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="aspect-video rounded-[2rem] overflow-hidden bg-gray-100 relative">
              <img
                src="https://picsum.photos/seed/contact-map/800/600"
                alt="Location Map"
                className="w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full flex items-center gap-2 shadow-xl">
                  <MapPin className="w-5 h-5 text-black" />
                  <span className="text-sm font-medium">Ibadan, Nigeria</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 p-8 md:p-12 rounded-[3rem] shadow-sm"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center gap-6 py-20"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-medium">Message Sent!</h3>
                <p className="text-gray-500 max-w-xs">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-black font-medium underline underline-offset-4"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="bg-white border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-black outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="bg-white border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-black outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+234..."
                      className="bg-white border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-black outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">
                      Type of Shoot
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="bg-white border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-black outline-none transition-all appearance-none"
                    >
                      <option>Portrait</option>
                      <option>Wedding</option>
                      <option>Event</option>
                      <option>Commercial</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your vision..."
                    className="bg-white border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-black outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 bg-black text-white py-5 rounded-2xl font-medium text-lg hover:bg-black/80 transition-all flex items-center justify-center gap-3 group shadow-xl"
                >
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
