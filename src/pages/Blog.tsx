import { useState } from 'react';
import { CalendarDays, Clock, Tag } from 'lucide-react';

const Blog = () => {
  const categories = ['All', 'Design', 'Development', 'Business', 'DevOps'];
  const [activeCat, setActiveCat] = useState('All');

  const posts = [
    { title: 'Mobile-First Design Principles', category: 'Design', date: 'Jan 30, 2026', time: '6 min', excerpt: 'Why mobile-first design leads to better UX and higher conversion. We break down the key principles and how to apply them.' },
    { title: 'E-commerce Optimization', category: 'Business', date: 'Jan 28, 2026', time: '10 min', excerpt: 'From checkout flow to performance: actionable tips to optimize your online store and reduce cart abandonment.' },
    { title: 'Cloud-Native Best Practices', category: 'Development', date: 'Jan 25, 2026', time: '9 min', excerpt: 'Building scalable, resilient applications with cloud-native patterns. Containers, orchestration, and observability.' },
    { title: 'API Design for Modern Apps', category: 'Development', date: 'Jan 22, 2026', time: '8 min', excerpt: 'REST vs GraphQL, versioning, authentication, and documentation strategies that make your API a pleasure to use.' },
    { title: 'UI Consistency with Design Systems', category: 'Design', date: 'Jan 20, 2026', time: '7 min', excerpt: 'How to create and maintain a design system that keeps your product consistent and your team aligned.' },
    { title: 'CI/CD Pipelines That Scale', category: 'DevOps', date: 'Jan 18, 2026', time: '11 min', excerpt: 'Setting up continuous integration and deployment for teams of all sizes. Speed, safety, and reliability.' },
  ];

  const filtered = activeCat === 'All' ? posts : posts.filter((p) => p.category === activeCat);

  return (
    <div>
      {/* Hero */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sohoza-500 font-semibold tracking-widest uppercase text-sm mb-4">Blog</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Latest from <span className="text-sohoza-500">Our Blog</span>
          </h1>
          <p className="mt-6 text-gray-600">Expert tutorials, insights, and industry guides.</p>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 sm:px-6 pb-6 sm:pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  activeCat === cat
                    ? 'bg-sohoza-50 text-sohoza-500 border border-sohoza-200'
                    : 'bg-white text-gray-600 hover:bg-sohoza-50 hover:text-sohoza-500 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((post, i) => (
              <article key={i} className="group rounded-2xl bg-white border border-gray-200 hover:border-sohoza-500/50 overflow-hidden shadow-sm card-hover">
                <div className="aspect-video bg-gradient-to-br from-sohoza-500/20 to-sohoza-400/10 flex items-center justify-center">
                  <Tag className="w-16 h-16 text-sohoza-500/40" />
                </div>
                <div className="p-5 sm:p-6">
                  <span className="text-xs font-semibold text-sohoza-500 uppercase tracking-wider">{post.category}</span>
                  <h3 className="mt-2 text-xl font-semibold text-gray-900 group-hover:text-sohoza-500 transition">{post.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm">{post.excerpt}</p>
                  <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="w-4 h-4" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {post.time}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center p-8 sm:p-12 rounded-3xl bg-white border border-gray-200 shadow-sm">
          <h2 className="section-title text-gray-900 mb-4">Stay in the Loop</h2>
          <p className="text-gray-600 mb-6">Get our latest posts and insights delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto w-full">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sohoza-500/50"
            />
            <button className="px-6 py-3 rounded-lg bg-sohoza-500 text-white font-semibold hover:bg-sohoza-600 transition shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
