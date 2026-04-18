import { Link } from 'react-router-dom';
import { Code2, Users, Lightbulb, Target, ArrowRight, Award, Globe } from 'lucide-react';

const About = () => {
  const values = [
    { title: 'Expert Development', desc: 'Leveraging cutting-edge technologies and best practices', icon: Code2 },
    { title: 'Client-Centric', desc: 'Your success is our primary focus and measure', icon: Users },
    { title: 'Innovative Solutions', desc: 'Creative approaches to complex business challenges', icon: Lightbulb },
  ];

  const aboutStats = [
    { value: '50+', label: 'Projects' },
    { value: '30+', label: 'Clients' },
    { value: '5+', label: 'Years' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sohoza-500 font-semibold tracking-widest uppercase text-sm mb-4">About Sohoza</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Building Tomorrow&apos;s
            <span className="block text-sohoza-500 mt-2">Digital Solutions</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600">A technology company dedicated to transforming businesses through innovative software.</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Sohoza was founded with a simple mission: to put your vision first. We believe that great software starts with understanding your goals and challenges.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Based in Kigali, Rwanda, we&apos;ve grown from a small team of passionate developers into a full-service digital agency serving clients across East Africa and beyond. Our name reflects our commitment—Your Vision, Our Priority.
              </p>
              <Link to="/contact" className="inline-flex items-center text-sohoza-500 font-semibold hover:gap-3 transition-all mt-4">
                Get in touch <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
            <div className="relative mt-8 md:mt-0">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-sohoza-500/20 to-sohoza-400/10 border border-sohoza-500/30 flex items-center justify-center">
                <Globe className="w-20 sm:w-24 h-20 sm:h-24 text-sohoza-500/50" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white border border-gray-200 rounded-xl shadow-lg p-3 flex items-center gap-2">
                <Award className="w-8 h-8 text-sohoza-500" />
                <div>
                  <p className="font-semibold text-gray-900">Award-Winning</p>
                  <p className="text-xs text-gray-500">Quality & Delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Target className="w-12 h-12 text-sohoza-500 mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-lg text-gray-600">
            To deliver exceptional digital solutions that empower businesses to grow, scale, and succeed in a connected world. We combine technical excellence with a deep understanding of our clients&apos; needs.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="section-title text-gray-900">Our <span className="text-sohoza-500">Values</span></h2>
          </div>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {values.map((v, i) => (
              <div key={i} className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <div className="w-14 h-14 rounded-xl bg-sohoza-50 flex items-center justify-center text-sohoza-500 mb-4">
                  <v.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 border-y border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {aboutStats.map((s, i) => (
              <div key={i}>
                <p className="font-display text-4xl font-bold text-sohoza-500">{s.value}</p>
                <p className="text-gray-600 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-title text-gray-900">Join Our <span className="text-sohoza-500">Team</span></h2>
          <p className="text-gray-600 mt-4 mb-8">We&apos;re always looking for talented developers, designers, and problem-solvers.</p>
          <Link to="/contact" className="btn-primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
};

export default About;
