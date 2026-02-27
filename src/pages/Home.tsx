import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import Login from './Login';

export default function Home() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 bg-dot-matrix">
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="w-7 h-7 text-red-400" strokeWidth={2} />
              <span className="text-xl font-bold text-gray-900" style={{ fontSize: '24px' }}>Spasht</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-80px)] py-16">
          <div className="space-y-8 max-w-xl">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight" style={{ marginBottom: '50px' }}>
              Empower Your Workforce in Every Language.
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed" style={{ marginBottom: '20px' }}>
              Turn complex company policies into interactive, voice-guided training modules. Bridge the literacy and language gap with AI-driven vernacular learning for your frontline employees.
            </p>

            <button
              onClick={() => setShowLogin(true)}
              className="group inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded-lg text-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Get Started — It's Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-lg aspect-square bg-gradient-to-br from-red-50 to-white rounded-3xl border-2 border-dashed border-red-200 flex items-center justify-center p-12">
              <div className="text-center space-y-3">
                <img src="/src/assets/test1.jpeg
                " alt="Placeholder" className="w-full h-full object-cover rounded-2xl" />
                
              </div>
            </div>
          </div>
        </div>
      </main>

      {showLogin && (
        <div className="fixed inset-0 z-50 animate-fade-in">
          <Login onClose={() => setShowLogin(false)} />
        </div>
      )}
    </div>
  );
}
