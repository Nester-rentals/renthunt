import { create } from 'zustand';

// Transient state interfaces
interface LandlordData {
  location: string;
  bedrooms: number;
  bathrooms: number;
  size: number;
  status: string;
  email: string;
}

interface RealtorData {
  experience: number;
  deals: string;
  mindset: string;
  email: string;
  cv?: File;
}

interface RenterData {
  email: string;
}

type WizardType = 'landlord' | 'realtor' | 'renter';

interface WinnowingState {
  // Current active wizard state
  activeWizard: WizardType | null;
  currentStep: number;
  
  // Data holders
  landlordData: Partial<LandlordData>;
  realtorData: Partial<RealtorData>;
  renterData: Partial<RenterData>;

  // Actions
  setActiveWizard: (wizard: WizardType | null) => void;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  
  updateLandlord: (data: Partial<LandlordData>) => void;
  updateRealtor: (data: Partial<RealtorData>) => void;
  updateRenter: (data: Partial<RenterData>) => void;
  
  reset: () => void;
}

export const useWinnowingStore = create<WinnowingState>((set) => ({
  activeWizard: null,
  currentStep: 0,
  
  landlordData: {},
  realtorData: {},
  renterData: {},

  setActiveWizard: (wizard) => set({ activeWizard: wizard, currentStep: 0 }),
  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
  prevStep: () => set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),

  updateLandlord: (data) => set((state) => ({ landlordData: { ...state.landlordData, ...data } })),
  updateRealtor: (data) => set((state) => ({ realtorData: { ...state.realtorData, ...data } })),
  updateRenter: (data) => set((state) => ({ renterData: { ...state.renterData, ...data } })),

  reset: () => set({
    activeWizard: null,
    currentStep: 0,
    landlordData: {},
    realtorData: {},
    renterData: {}
  })
}));
