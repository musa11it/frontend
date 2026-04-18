import { Link } from 'react-router-dom';
import { Linkedin, Github, Mail } from 'lucide-react';

const Team = () => {
  const team = [
    { name: 'Alex M.', role: 'CEO & Co-Founder', initials: 'AM', linkedin: '#', github: '#', email: 'alex@sohoza.com' },
    { name: 'Sarah K.', role: 'CTO', initials: 'SK', linkedin: '#', github: '#', email: 'sarah@sohoza.com' },
    { name: 'James T.', role: 'Lead Developer', initials: 'JT', linkedin: '#', github: '#', email: 'james@sohoza.com' },
    { name: 'Emma L.', role: 'Lead Designer', initials: 'EL', linkedin: '#', github: '#', email: 'emma@sohoza.com' },
    { name: 'David R.', role: 'DevOps Engineer', initials: 'DR', linkedin: '#', github: '#', email: 'david@sohoza.com' },
    { name: 'Lisa P.', role: 'Project Manager', initials: 'LP', linkedin: '#', github: '#', email: 'lisa@sohoza.com' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sohoza-500 font-semibold tracking-widest uppercase text-sm mb-4">Our Team</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Elite Talent,
            <span className="block text-sohoza-500 mt-2">Exceptional Results</span>
          </h1>
          <p className="mt-6 text-gray-600">World-class professionals who push boundaries and deliver excellence.</p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {team.map((member, i) => (
              <div key={i} className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm card-hover">
                <div className="w-20 h-20 rounded-full bg-sohoza-100 text-sohoza-600 font-display font-bold text-xl flex items-center justify-center mb-4">
                  {member.initials}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sohoza-500 font-medium text-sm mb-4">{member.role}</p>
                <div className="flex gap-3">
                  <a href={member.linkedin} aria-label="LinkedIn" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:text-sohoza-500 hover:bg-sohoza-50 transition">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href={member.github} aria-label="GitHub" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:text-sohoza-500 hover:bg-sohoza-50 transition">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={`mailto:${member.email}`} aria-label="Email" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:text-sohoza-500 hover:bg-sohoza-50 transition">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center p-8 sm:p-12 rounded-3xl bg-sohoza-50 border border-sohoza-200">
          <h2 className="section-title text-gray-900 mb-4">Join Our <span className="text-sohoza-500">Team</span></h2>
          <p className="text-gray-600 mb-8">We&apos;re always looking for talented developers, designers, and problem-solvers.</p>
          <Link to="/contact" className="btn-primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
};

export default Team;
