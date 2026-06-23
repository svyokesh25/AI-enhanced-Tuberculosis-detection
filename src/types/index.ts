export interface XRayResult {
  tb_probability: number;
  confidence: number;
  findings: string[];
  analysis_type: string;
}

export interface AudioResult {
  tb_probability: number;
  confidence: number;
  cough_type: string;
  features: { mfcc_variance: number; spectral_centroid: number; zero_crossing_rate: number };
  analysis_type: string;
}

export interface ClinicalResult {
  risk_score: number;
  risk_level: 'Low' | 'Moderate' | 'High';
  analysis_type: string;
}

export interface FusionResult {
  final_probability: number;
  risk_level: string;
  recommendation: string;
  modalities_used: string[];
}

export interface CombinedResult {
  xray: XRayResult | null;
  audio: AudioResult | null;
  clinical: ClinicalResult | null;
  fusion: FusionResult;
}

export interface Symptoms {
  persistent_cough: boolean;
  cough_duration_weeks: number;
  night_sweats: boolean;
  weight_loss: boolean;
  fever: boolean;
  fatigue: boolean;
  chest_pain: boolean;
  hemoptysis: boolean;
  loss_of_appetite: boolean;
  shortness_of_breath: boolean;
  tb_contact: boolean;
  hiv_positive: boolean;
  diabetes: boolean;
}
