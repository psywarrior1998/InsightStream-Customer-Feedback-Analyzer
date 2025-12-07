export interface FeedbackItem {
  id: string;
  text: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  customer_segment: 'promoter' | 'passive' | 'detractor';
  themes: string[];
  pain_points: string[];
  positive_signals: string[];
  summary: string;
}

export interface StrategicAnalysis {
  next_7_days_priorities: string[];
  immediate_support_actions: string[];
  risk_of_inaction: string;
}

export interface OverallAnalysis {
  sentiment_distribution: {
    positive: number;
    neutral: number;
    negative: number;
  };
  top_themes: string[];
  top_pain_points: string[];
  top_positive_signals: string[];
  executive_summary: string;
  strategic_analysis: StrategicAnalysis;
}

export interface AnalysisResult {
  overall: OverallAnalysis;
  per_feedback: FeedbackItem[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}
