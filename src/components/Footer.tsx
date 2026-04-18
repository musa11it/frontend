import { Facebook, Twitter, Linkedin, Github, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/pic1.png';

const Footer = () => {
  const socials = [
    { Icon: Facebook, label: 'Facebook', href: '#' },
    { Icon: Twitter, label: 'Twitter', href: '#' },
    { Icon: Linkedin, label: 'LinkedIn', href: '#' },
    { Icon: Github, label: 'GitHub', href: '#' },
    { Icon: Instagram, label: 'Instagram', href: '#' },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 text-gray-600 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6 bg-transparent">
              <img src={logo} alt="Sohoza System - Your Vision, Our Priority" className="h-12 w-auto max-w-[220px] object-contain object-left bg-transparent" />
            </Link>
            <p className="text-sm text-gray-600 mb-6 max-w-xs">
              Building tomorrow's digital solutions today. Your Vision, Our Priority.
            </p>
            <h4 className="text-gray-900 font-semibold mb-3">Stay Updated</h4>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 min-w-0 px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sohoza-500/50 focus:border-sohoza-500 text-base"
              />
              <button className="w-full sm:w-auto px-6 py-3 rounded-lg bg-sohoza-500 text-white font-semibold hover:bg-sohoza-600 transition shrink-0">
                Subscribe
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-sohoza-500 transition flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-sohoza-500" />About Us</Link></li>
              <li><Link to="/team" className="hover:text-sohoza-500 transition flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-sohoza-500" />Our Team</Link></li>
              <li><Link to="/services" className="hover:text-sohoza-500 transition flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-sohoza-500" />Services</Link></li>
              <li><Link to="/blog" className="hover:text-sohoza-500 transition flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-sohoza-500" />Blog</Link></li>
              <li><Link to="/contact" className="hover:text-sohoza-500 transition flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-sohoza-500" />Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="hover:text-sohoza-500 transition">Web Development</Link></li>
              <li><Link to="/services" className="hover:text-sohoza-500 transition">Mobile Apps</Link></li>
              <li><Link to="/services" className="hover:text-sohoza-500 transition">Full-Stack Solutions</Link></li>
              <li><Link to="/services" className="hover:text-sohoza-500 transition">Cloud & DevOps</Link></li>
              <li><Link to="/services" className="hover:text-sohoza-500 transition">Consulting</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-sohoza-500 shrink-0" />
                <a href="mailto:info@sohoza.com" className="hover:text-sohoza-500 transition">info@sohoza.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-sohoza-500 shrink-0" />
                <span>+250 XXX XXX XXX</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-sohoza-500 shrink-0" />
                <span>Kigali, Rwanda</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              {socials.map(({ Icon, label, href }) => (
                <a key={label} href={href} aria-label={label} className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:text-sohoza-500 hover:bg-sohoza-50 transition">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-10 sm:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} Sohoza. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-sohoza-500 transition">Privacy Policy</a>
            <a href="#" className="hover:text-sohoza-500 transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
