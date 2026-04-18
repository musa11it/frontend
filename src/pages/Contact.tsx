import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  const contacts = [
    { icon: Mail, title: 'Email', desc: 'info@sohoza.com', href: 'mailto:info@sohoza.com' },
    { icon: Phone, title: 'Phone', desc: '+250 XXX XXX XXX', href: 'tel:+250XXXXXXXXX' },
    { icon: MapPin, title: 'Address', desc: 'Kigali, Rwanda', href: '#' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sohoza-500 font-semibold tracking-widest uppercase text-sm mb-4">Contact</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Get in <span className="text-sohoza-500">Touch</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600">Ready to start your project? We&apos;d love to hear from you.</p>
        </div>
      </section>

      {/* Contact Cards + Form */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="space-y-6">
              {contacts.map((c, i) => (
                <a key={i} href={c.href} className="block p-6 rounded-2xl bg-white border border-gray-200 hover:border-sohoza-500/50 shadow-sm transition">
                  <div className="w-12 h-12 rounded-xl bg-sohoza-50 flex items-center justify-center text-sohoza-500 mb-4">
                    <c.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{c.title}</h4>
                  <p className="text-gray-600 text-sm">{c.desc}</p>
                </a>
              ))}
              <div className="p-6 rounded-2xl bg-sohoza-50 border border-sohoza-200">
                <MessageSquare className="w-8 h-8 text-sohoza-500 mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">Live Chat</h4>
                <p className="text-sm text-gray-600">Chat with us—click the bubble in the corner!</p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Send us a message</h3>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <input type="text" className="input" placeholder="Your name" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input type="email" className="input" placeholder="you@example.com" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                    <input type="text" className="input" placeholder="Company name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service</label>
                    <select className="input">
                      <option value="">Select a service</option>
                      <option>Web Development</option>
                      <option>Mobile Apps</option>
                      <option>Full-Stack</option>
                      <option>Cloud & DevOps</option>
                      <option>Consulting</option>
                      <option>UI/UX Design</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                    <select className="input">
                      <option value="">Select budget</option>
                      <option>$1k - $5k</option>
                      <option>$5k - $15k</option>
                      <option>$15k - $50k</option>
                      <option>$50k+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tell us about your project *</label>
                    <textarea className="input min-h-[120px]" placeholder="Describe your project..." required rows={4} />
                  </div>
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Send Message <Send className="w-4 h-4 ml-2 inline" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
