import { useNavigate } from 'react-router-dom';
import { Users, User, UserPlus } from 'lucide-react';
import { useUserPreferencesStore } from '@/stores/userPreferencesStore';
import type { LivingSituation } from '@/types/user';

export const LivingSituationScreen = () => {
  const navigate = useNavigate();
  const { setLivingSituation, setCurrentStep } = useUserPreferencesStore();

  const handleSelection = (situation: LivingSituation) => {
    setLivingSituation(situation);
    setCurrentStep(2);
    navigate('/onboarding/location');
  };

  const situations = [
    {
      id: 'solo' as LivingSituation,
      icon: User,
      title: 'Renting Alone',
      description: 'Looking for your own place',
      color: 'blue',
    },
    {
      id: 'group' as LivingSituation,
      title: 'With Friends',
      icon: Users,
      description: 'Already have roommates lined up',
      color: 'green',
    },
    {
      id: 'seeking' as LivingSituation,
      icon: UserPlus,
      title: 'Need Roommates',
      description: 'Looking to find compatible roommates',
      color: 'purple',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col p-6 bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('/onboarding')}
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            ← Back
          </button>
          <span className="text-sm text-gray-500">Step 1 of 6</span>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
          What's your living situation?
        </h1>
        <p className="text-gray-600 text-lg">
          This helps us match you with the right apartments
        </p>
      </div>

      {/* Options */}
      <div className="flex-1 space-y-4">
        {situations.map((situation) => {
          const Icon = situation.icon;

          return (
            <button
              key={situation.id}
              onClick={() => handleSelection(situation.id)}
              className="w-full p-8 rounded-2xl border-2 border-white bg-white shadow-lg hover:shadow-2xl transition-all duration-300 text-left hover:scale-105 transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-5">
                <div className={`p-4 rounded-xl shadow-md ${
                  situation.color === 'blue' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                  situation.color === 'green' ? 'bg-gradient-to-br from-green-500 to-green-600' : 
                  'bg-gradient-to-br from-purple-500 to-purple-600'
                }`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {situation.title}
                  </h3>
                  <p className="text-base text-gray-600">
                    {situation.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <div className="h-full bg-gradient-to-r from-indigo-600 to-blue-500 rounded-full transition-all duration-500" style={{ width: '16.67%' }} />
        </div>
      </div>
    </div>
  );
};
