import { Github } from 'lucide-react';
import { auth } from '../services/api';

export default function LoginPage() {
  const handleLogin = () => {
    window.location.href = auth.getLoginUrl();
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8 text-center">
          {/* Logo */}
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Github className="w-8 h-8 text-white" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-white mb-2">
            Pipeline Visualizer
          </h1>
          <p className="text-gray-400 mb-8">
            Visualize your GitHub Actions workflows in real-time
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 mb-8 text-left">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl mb-2">📊</div>
              <div className="text-sm font-medium text-white">Visual Pipeline</div>
              <div className="text-xs text-gray-500">Interactive flow diagrams</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl mb-2">⚡</div>
              <div className="text-sm font-medium text-white">Real-time</div>
              <div className="text-xs text-gray-500">Live status updates</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl mb-2">🔍</div>
              <div className="text-sm font-medium text-white">Job Details</div>
              <div className="text-xs text-gray-500">Steps and logs</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl mb-2">📁</div>
              <div className="text-sm font-medium text-white">All Repos</div>
              <div className="text-xs text-gray-500">Browse your projects</div>
            </div>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-gray-900 font-medium py-3 px-6 rounded-lg transition-colors"
          >
            <Github className="w-5 h-5" />
            Continue with GitHub
          </button>

          {/* Footer */}
          <p className="text-xs text-gray-600 mt-6">
            We only request read access to your repositories and workflows
          </p>
        </div>
      </div>
    </div>
  );
}
