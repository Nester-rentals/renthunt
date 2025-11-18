import { Outlet } from 'react-router-dom';

export const OnboardingLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-400 relative overflow-hidden">
      <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl"></div>
      <div className="relative z-10 max-w-md mx-auto px-4 py-8">
        <Outlet />
      </div>
    </div>
  );
};
