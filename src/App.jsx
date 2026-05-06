import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-primary selection:text-white scroll-smooth">
      {/* NAVBAR */}
      <nav className="fixed w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-400">
                ModernUI
              </span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#home" className="text-gray-300 hover:text-white transition px-3 py-2 text-sm font-medium">Home</a>
                <a href="#features" className="text-gray-300 hover:text-white transition px-3 py-2 text-sm font-medium">Features</a>
                <a href="#pricing" className="text-gray-300 hover:text-white transition px-3 py-2 text-sm font-medium">Pricing</a>
              </div>
            </div>
            <div>
              <button 
                onClick={() => scrollTo('pricing')}
                className="bg-primary hover:bg-indigo-600 text-white px-6 py-2.5 rounded-full font-medium transition shadow-[0_4px_14px_0_rgba(99,102,241,0.39)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.23)] hover:-translate-y-0.5"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pb-32 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 mb-8 mt-12">
            ✨ Premium Tailwind Design
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Build the future with <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-primary">
              Tailwind CSS
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-400 mx-auto mb-10">
            Create stunning, responsive, and animated user interfaces that leave a lasting impression. 
            Experience the next level of web design today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
            <button 
              onClick={() => scrollTo('pricing')}
              className="bg-primary hover:bg-indigo-600 text-white px-8 py-3.5 rounded-full text-lg font-medium transition shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5"
            >
              Start Building
            </button>
            <button 
              onClick={() => scrollTo('features')}
              className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-3.5 rounded-full text-lg font-medium transition backdrop-blur-sm hover:-translate-y-0.5"
            >
              View Components
            </button>
          </div>
          
          {/* Interactive Component Area */}
          <div className="mx-auto max-w-md bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
            <p className="text-gray-300 mb-6 text-sm uppercase tracking-wider font-semibold">Interactive Counter App</p>
            <div className="flex items-center justify-center gap-6">
              <button 
                onClick={() => setCount(c => c - 1)}
                className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-2xl active:scale-95"
              >
                -
              </button>
              <span className="text-5xl font-bold w-24 text-center bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400 tabular-nums">
                {count}
              </span>
              <button 
                onClick={() => setCount(c => c + 1)}
                className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-2xl active:scale-95"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose ModernUI?</h2>
            <p className="text-gray-400 text-lg">Everything you need to build a professional website in record time.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:-translate-y-2 hover:bg-white/10 transition duration-300">
              <div className="text-4xl mb-6">🚀</div>
              <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
              <p className="text-gray-400 leading-relaxed">Optimized for performance with instant load times and smooth 60fps animations via Tailwind.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:-translate-y-2 hover:bg-white/10 transition duration-300">
              <div className="text-4xl mb-6">📱</div>
              <h3 className="text-xl font-bold mb-3">Fully Responsive</h3>
              <p className="text-gray-400 leading-relaxed">Looks perfect on every device, from large desktop monitors to tiny mobile screens seamlessly.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:-translate-y-2 hover:bg-white/10 transition duration-300">
              <div className="text-4xl mb-6">🎨</div>
              <h3 className="text-xl font-bold mb-3">Utility-First</h3>
              <p className="text-gray-400 leading-relaxed">Built entirely with Tailwind CSS utility classes, making it extremely easy to customize.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-24">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-400 text-lg">Start for free, upgrade when you need more power.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-sm flex flex-col">
              <h3 className="text-2xl text-gray-300 font-semibold mb-2">Starter</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">$0</span>
                <span className="text-gray-400">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1 text-gray-300">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  Basic components
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  Community support
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  1 Project
                </li>
              </ul>
              <button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/10 py-3 rounded-xl font-semibold transition">
                Choose Starter
              </button>
            </div>
            
            {/* Pro Plan */}
            <div className="bg-primary/5 border border-primary/30 p-10 rounded-3xl relative transform md:-translate-y-4 shadow-2xl shadow-primary/20 flex flex-col">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                MOST POPULAR
              </div>
              <h3 className="text-2xl text-indigo-300 font-semibold mb-2">Pro</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">$29</span>
                <span className="text-indigo-200/60">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1 text-gray-200">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  All premium components
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  Priority support
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  Unlimited Projects
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  Custom animations
                </li>
              </ul>
              <button className="w-full bg-primary hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5">
                Choose Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-slate-900/80 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between gap-10 mb-16">
            <div className="md:w-1/3">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-400 mb-4 inline-block">
                ModernUI
              </span>
              <p className="text-gray-400">Building the web of tomorrow, today with Tailwind CSS.</p>
            </div>
            <div className="flex gap-16">
              <div>
                <h4 className="text-white font-semibold mb-4">Product</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-white transition">Features</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition">Pricing</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition">Documentation</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Company</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-white transition">About Us</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition">Careers</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition">Contact</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} ModernUI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
