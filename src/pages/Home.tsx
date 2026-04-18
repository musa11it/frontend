import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Smartphone, Cloud, Shield, Zap, Quote } from 'lucide-react';

const Home = () => {
  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '30+', label: 'Happy Clients' },
    { value: '5+', label: 'Years Experience' },
    { value: '99%', label: 'Client Satisfaction' },
  ];

  const services = [
    { title: 'Web Development', desc: 'Custom websites & web apps', icon: Code2, href: '/services' },
    { title: 'Mobile Apps', desc: 'iOS & Android solutions', icon: Smartphone, href: '/services' },
    { title: 'Cloud & DevOps', desc: 'Scalable infrastructure', icon: Cloud, href: '/services' },
  ];

  const whyUs = [
    { title: 'Expert Development', desc: 'Cutting-edge tech and best practices', icon: Code2 },
    { title: 'Client-Centric', desc: 'Your success is our measure', icon: Shield },
    { title: 'Innovative Solutions', desc: 'Creative approaches to complex challenges', icon: Zap },
  ];

  const testimonials = [
    { quote: 'Sohoza delivered our platform on time and exceeded expectations.', author: 'Jane K.', role: 'CEO, TechStart' },
    { quote: 'Professional team and outstanding communication throughout.', author: 'David M.', role: 'CTO, InnovateCo' },
    { quote: 'Best development partner we have worked with. Highly recommend.', author: 'Sarah L.', role: 'Founder, ScaleUp' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
        <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-30" style={{ backgroundImage: 'linear-gradient(to right, rgba(6, 182, 212, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.05) 1px, transparent 1px)' }} />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sohoza-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-sohoza-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <p className="text-sohoza-600 font-semibold tracking-widest uppercase text-sm mb-4 animate-fade-up">Your Vision, Our Priority</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight animate-fade-up">
            We Build
            <span className="block text-sohoza-500 mt-2">Digital Excellence</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto animate-fade-up stagger-1">
            Transforming ambitious ideas into exceptional digital experiences. Web, mobile, cloud & consulting.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-4 animate-fade-up stagger-2">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">
              Start Your Project <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Link>
            <Link to="/services" className="btn-outline w-full sm:w-auto">Explore Services</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-16 border-y border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="font-display text-3xl sm:text-4xl font-bold text-sohoza-500">{s.value}</p>
                <p className="text-sm sm:text-base text-gray-600 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="section-title text-gray-900">What We <span className="text-sohoza-500">Offer</span></h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Full-stack development and digital solutions tailored to your business.</p>
          </div>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {services.map((s, i) => (
              <Link key={i} to={s.href} className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 hover:border-sohoza-500/50 shadow-sm card-hover group">
                <div className="w-14 h-14 rounded-xl bg-sohoza-50 flex items-center justify-center text-sohoza-500 mb-4 group-hover:bg-sohoza-100 transition">
                  <s.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
                <span className="inline-flex items-center text-sohoza-500 font-semibold mt-3 text-sm">Learn more <ArrowRight className="w-4 h-4 ml-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="section-title text-gray-900">Why Choose <span className="text-sohoza-500">Sohoza</span></h2>
            <p className="mt-4 text-gray-600">We combine expertise with a client-first approach.</p>
          </div>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {whyUs.map((item, i) => (
              <div key={i} className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 text-center shadow-sm">
                <div className="w-14 h-14 rounded-xl bg-sohoza-50 flex items-center justify-center text-sohoza-500 mx-auto mb-4">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="section-title text-gray-900">What <span className="text-sohoza-500">Clients Say</span></h2>
            <p className="mt-4 text-gray-600">Trusted by startups and enterprises.</p>
          </div>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm card-hover">
                <Quote className="w-10 h-10 text-sohoza-500/50 mb-4" />
                <p className="text-gray-600 mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-semibold text-gray-900">{t.author}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center p-8 sm:p-12 rounded-3xl bg-sohoza-50 border border-sohoza-200">
          <h2 className="section-title text-gray-900">Ready to Build Something <span className="text-sohoza-500">Amazing?</span></h2>
          <p className="mt-4 text-gray-600">Let&apos;s turn your vision into reality. Get in touch today.</p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">Get in Touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
