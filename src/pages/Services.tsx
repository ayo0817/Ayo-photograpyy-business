import { motion } from 'motion/react';
import { Check, ArrowRight, Star, Heart, Users, Calendar, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const packages = [
  {
    name: 'Basic',
    price: '₦50,000',
    description: 'Perfect for quick individual portrait sessions.',
    features: [
      '1 Hour Session',
      '10 Retouched Images',
      '1 Outfit Change',
      'Online Gallery Access',
      '7-Day Delivery',
    ],
    popular: false,
  },
  {
    name: 'Standard',
    price: '₦120,000',
    description: 'Ideal for small events or detailed lifestyle shoots.',
    features: [
      '3 Hour Session',
      '30 Retouched Images',
      '3 Outfit Changes',
      'Online Gallery Access',
      'High-Res Digital Files',
      '5-Day Delivery',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '₦250,000',
    description: 'Full coverage for weddings and large events.',
    features: [
      '8 Hour Session',
      '100+ Retouched Images',
      'Unlimited Outfit Changes',
      'Online Gallery Access',
      'Physical Photo Album',
      '3-Day Delivery',
      'Second Photographer',
    ],
    popular: false,
  },
];

const serviceTypes = [
  {
    title: 'Portrait Sessions',
    icon: Users,
    description: 'Professional headshots, lifestyle portraits, and family sessions designed to capture your personality.',
  },
  {
    title: 'Event Coverage',
    icon: Calendar,
    description: 'Comprehensive photography for corporate events, parties, and celebrations of all sizes.',
  },
  {
    title: 'Weddings',
    icon: Heart,
    description: 'Cinematic and documentary-style wedding photography that captures every emotional moment of your big day.',
  },
  {
    title: 'Commercial',
    icon: Camera,
    description: 'High-quality product photography and brand imagery to help your business stand out.',
  },
];

export default function Services() {
  return (
    <div className="pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4 block">
            Services & Pricing
          </span>
          <h1 className="text-5xl md:text-7xl font-sans font-medium tracking-tight text-black mb-8 leading-none">
            Choose Your Package
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Transparent pricing and tailored services to meet your specific photography needs.
          </p>
        </div>

        {/* Service Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {serviceTypes.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-8 bg-gray-50 rounded-[2rem] flex flex-col gap-6 hover:bg-black hover:text-white transition-all group"
            >
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-medium">{service.title}</h3>
              <p className="text-gray-500 group-hover:text-gray-400 transition-colors leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className={cn(
                'relative p-10 rounded-[3rem] flex flex-col gap-8 border-2 transition-all',
                pkg.popular
                  ? 'border-black bg-black text-white shadow-2xl scale-105 z-10'
                  : 'border-gray-100 bg-white text-black hover:border-gray-200'
              )}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="text-2xl font-medium mb-2">{pkg.name}</h3>
                <p className={cn("text-sm", pkg.popular ? "text-gray-400" : "text-gray-500")}>
                  {pkg.description}
                </p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">{pkg.price}</span>
                <span className={cn("text-sm", pkg.popular ? "text-gray-400" : "text-gray-500")}>
                  / session
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {pkg.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check className={cn("w-5 h-5", pkg.popular ? "text-white" : "text-black")} />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className={cn(
                  'mt-auto w-full py-4 rounded-2xl font-medium text-center transition-all',
                  pkg.popular
                    ? 'bg-white text-black hover:bg-gray-200'
                    : 'bg-black text-white hover:bg-black/80'
                )}
              >
                Book Now
              </Link>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section Placeholder */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-medium mb-8">Have a custom request?</h2>
          <p className="text-gray-500 mb-12 text-lg leading-relaxed">
            I understand that every project is unique. If you have specific requirements or a large-scale project, feel free to reach out for a custom quote.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-black font-medium text-lg hover:gap-4 transition-all"
          >
            Contact for Custom Quote <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
