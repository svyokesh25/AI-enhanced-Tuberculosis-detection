import { createContext, useContext, useState, ReactNode } from 'react';
import type { CombinedResult, Symptoms } from '../types';

interface AnalysisState {
  xrayImage: string | null;
  audioData: string | null;
  symptoms: Symptoms;
  result: CombinedResult | null;
  isLoading: boolean;
  activeTab: number;
}

interface AnalysisContextValue extends AnalysisState {
  setXrayImage: (v: string | null) => void;
  setAudioData: (v: string | null) => void;
  setSymptoms: (s: Symptoms) => void;
  setResult: (r: CombinedResult | null) => void;
  setIsLoading: (v: boolean) => void;
  setActiveTab: (n: number) => void;
  resetAll: () => void;
}

const defaultSymptoms: Symptoms = {
  persistent_cough: false,
  cough_duration_weeks: 0,
  night_sweats: false,
  weight_loss: false,
  fever: false,
  fatigue: false,
  chest_pain: false,
  hemoptysis: false,
  loss_of_appetite: false,
  shortness_of_breath: false,
  tb_contact: false,
  hiv_positive: false,
  diabetes: false,
};

const AnalysisContext = createContext<AnalysisContextValue | null>(null);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [xrayImage, setXrayImage] = useState<string | null>(null);
  const [audioData, setAudioData] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState<Symptoms>(defaultSymptoms);
  const [result, setResult] = useState<CombinedResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const resetAll = () => {
    setXrayImage(null);
    setAudioData(null);
    setSymptoms(defaultSymptoms);
    setResult(null);
    setIsLoading(false);
    setActiveTab(0);
  };

  return (
    <AnalysisContext.Provider value={{
      xrayImage, setXrayImage,
      audioData, setAudioData,
      symptoms, setSymptoms,
      result, setResult,
      isLoading, setIsLoading,
      activeTab, setActiveTab,
      resetAll,
    }}>
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  const ctx = useContext(AnalysisContext);
  if (!ctx) throw new Error('useAnalysis must be used within AnalysisProvider');
  return ctx;
}
