import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';

export const WelcomeScreen = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/onboarding/living-situation');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <div className="mb-8">
        <div className="w-32 h-32 bg-white/20 backdrop-blur-lg rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl border border-white/30">
          <Home className="w-16 h-16 text-white drop-shadow-lg" />
        </div>
        <h1 className="text-6xl font-bold text-white mb-3 drop-shadow-lg tracking-tight">
          RentHunt
        </h1>
        <p className="text-xl text-white/90 font-medium">
          Find your perfect home & roommate match
        </p>
      </div>

      <div className="w-full max-w-sm space-y-4 mb-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
        <div className="flex items-start gap-3 text-left">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
            <span className="text-indigo-600 font-bold text-base">1</span>
          </div>
          <div>
            <h3 className="font-semibold text-white text-base">Share your preferences</h3>
            <p className="text-sm text-white/80">Tell us about your ideal home and roommate</p>
          </div>
        </div>

        <div className="flex items-start gap-3 text-left">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
            <span className="text-indigo-600 font-bold text-base">2</span>
          </div>
          <div>
            <h3 className="font-semibold text-white text-base">Swipe & match</h3>
            <p className="text-sm text-white/80">Browse apartments with compatibility scores</p>
          </div>
        </div>

        <div className="flex items-start gap-3 text-left">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
            <span className="text-indigo-600 font-bold text-base">3</span>
          </div>
          <div>
            <h3 className="font-semibold text-white text-base">Schedule viewings</h3>
            <p className="text-sm text-white/80">Book tours and find your new home</p>
          </div>
        </div>
      </div>

      <button
        onClick={handleGetStarted}
        className="w-full max-w-sm bg-white text-indigo-600 font-bold py-5 px-6 rounded-2xl hover:bg-white/90 transition-all duration-200 shadow-2xl hover:shadow-xl hover:scale-105 transform text-lg"
      >
        Get Started
      </button>

      <p className="mt-4 text-sm text-white/70 font-medium">
        Takes less than 2 minutes to complete
      </p>
    </div>
  );
};
