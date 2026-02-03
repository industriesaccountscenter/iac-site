import React, { useState } from 'react';
import { ViewState } from './types';
import StudentView from './components/StudentView';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { GraduationCap, Lock, Home } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <StudentView />;
      case 'ADMIN_LOGIN':
        return <AdminLogin onLoginSuccess={() => setCurrentView('ADMIN_DASHBOARD')} />;
      case 'ADMIN_DASHBOARD':
        return <AdminDashboard onLogout={() => setCurrentView('HOME')} />;
      default:
        return <StudentView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation Bar */}
      <nav className="bg-blue-900 text-white shadow-lg no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentView('HOME')}>
              <div className="bg-white p-2 rounded-full mr-3">
                <GraduationCap className="h-6 w-6 text-blue-900" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">Industries Accounts Center</h1>
                <p className="text-xs text-blue-200">Excellence in Education</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {currentView === 'ADMIN_DASHBOARD' ? (
                <button 
                  onClick={() => setCurrentView('HOME')}
                  className="text-sm font-medium hover:text-blue-200 transition-colors"
                >
                  Public View
                </button>
              ) : (
                <button 
                  onClick={() => setCurrentView(currentView === 'HOME' ? 'ADMIN_LOGIN' : 'HOME')}
                  className="flex items-center px-3 py-2 rounded-md hover:bg-blue-800 transition-colors text-sm font-medium"
                >
                  {currentView === 'HOME' ? (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Admin Login
                    </>
                  ) : (
                    <>
                      <Home className="w-4 h-4 mr-2" />
                      Home
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 no-print mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">© {new Date().getFullYear()} Industries Accounts Center. All rights reserved.</p>
          <p className="text-sm">Empowering students with practical accounting and computer skills.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;