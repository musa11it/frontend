import { Link } from 'react-router-dom';
import {
  Globe,
  Smartphone,
  Layers,
  Cloud,
  MessageSquare,
  Palette,
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Web Development',
      desc: 'Enterprise-grade websites and web applications built with modern frameworks. Fast, secure, and scalable.',
      tags: ['React', 'Next.js', 'Node.js', 'SEO'],
      icon: Globe,
    },
    {
      title: 'Mobile Apps',
      desc: 'Native and cross-platform mobile applications for iOS and Android. Beautiful UX and performance.',
      tags: ['React Native', 'Flutter', 'iOS', 'Android'],
      icon: Smartphone,
    },
    {
      title: 'Full-Stack Solutions',
      desc: 'End-to-end development from database design to frontend. APIs, auth, and integrations.',
      tags: ['REST', 'GraphQL', 'PostgreSQL', 'MongoDB'],
      icon: Layers,
    },
    {
      title: 'Cloud & DevOps',
      desc: 'Cloud architecture, CI/CD, containerization, and infrastructure as code for reliability at scale.',
      tags: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      icon: Cloud,
    },
    {
      title: 'Consulting',
      desc: 'Technical audits, architecture reviews, and strategy to help you make the right technology choices.',
      tags: ['Strategy', 'Architecture', 'Security'],
      icon: MessageSquare,
    },
    {
      title: 'UI/UX Design',
      desc: 'User research, wireframes, prototypes, and design systems for products users love.',
      tags: ['Figma', 'Prototyping', 'Design Systems'],
      icon: Palette,
    },
  ];

  const extras = [
    { title: 'Maintenance & Support', desc: 'Ongoing updates, monitoring, and support.' },
    { title: 'Integration Services', desc: 'Connect your apps with third-party APIs and services.' },
    { title: 'Training & Documentation', desc: 'Handover and training for your team.' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sohoza-500 font-semibold tracking-widest uppercase text-sm mb-4">Our Services</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Premium <span className="text-sohoza-500">Software Services</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600">Tailored to accelerate your digital transformation journey.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-gray-900 text-center mb-10 sm:mb-12">
            Our <span className="text-sohoza-500">Services</span>
          </h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((s, i) => (
              <div
                key={i}
                className="group p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 hover:border-sohoza-500/50 shadow-sm card-hover"
              >
                <div className="w-16 h-16 rounded-xl bg-sohoza-50 flex items-center justify-center text-sohoza-500 mb-6 group-hover:bg-sohoza-100 transition">
                  <s.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{s.title}</h3>
                <p className="text-gray-600 mb-4">{s.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {s.tags.map((tag, j) => (
                    <span key={j} className="px-3 py-1 rounded-full text-xs font-medium bg-sohoza-50 text-sohoza-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link to="/contact" className="inline-flex items-center text-sohoza-500 font-semibold text-sm hover:gap-2 transition-all">
                  Get a quote <span className="ml-1">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extras */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-gray-900 text-center mb-10 sm:mb-12">
            And <span className="text-sohoza-500">More</span>
          </h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6">
            {extras.map((e, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-2">{e.title}</h4>
                <p className="text-gray-600 text-sm">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center p-8 sm:p-12 rounded-3xl bg-sohoza-50 border border-sohoza-200">
          <h2 className="section-title text-gray-900 mb-4">
            Not Sure Where to <span className="text-sohoza-500">Start?</span>
          </h2>
          <p className="text-gray-600 mb-6">Tell us about your project and we&apos;ll recommend the right services.</p>
          <Link to="/contact" className="btn-primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
