import { Link } from 'react-router-dom';
import { Camera, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-2 group">
            <Camera className="w-8 h-8 text-white" />
            <span className="text-xl font-sans font-medium tracking-tighter">
              AYO ADEAGBO
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Capturing moments that matter. Professional photography services based in Ibadan, Nigeria.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/_that3a.y"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="mailto:ayo2adeagbo@gmail.com"
              className="hover:text-gray-400 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Navigation
          </h3>
          <ul className="flex flex-col gap-4">
            {footerLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Contact
          </h3>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <Mail className="w-4 h-4" />
              <span>ayo2adeagbo@gmail.com</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <Phone className="w-4 h-4" />
              <span>+234 (0) 800 000 0000</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>Ibadan, Nigeria</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Newsletter
          </h3>
          <p className="text-gray-400 text-sm">
            Subscribe to get updates on new projects and special offers.
          </p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Email address"
              className="bg-white/10 border-none rounded-lg px-4 py-2 text-sm flex-1 focus:ring-1 focus:ring-white/50 outline-none"
            />
            <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
        <p>© {new Date().getFullYear()} Ayo Adeagbo Photography. All rights reserved.</p>
        <p>Designed with intention.</p>
      </div>
    </footer>
  );
}
