export interface InsightItem {
  type: 'observation' | 'analysis' | 'question' | 'suggestion';
  content: string;
  // Support for multi-paragraph insights
  paragraphRange: {
    start: string; // paragraph id
    end?: string;  // paragraph id (if omitted, only applies to start)
  };
}

export interface BilingualParagraph {
  id: string;
  primary: string;
  secondary: string;
}

export interface GlobalAnalysis {
  title: string;
  content: string;
}

export interface BilingualContent {
  title: {
    primary: string;
    secondary: string;
  };
  metadata?: {
    primaryLanguage: string; // e.g., "English", "中文"
    secondaryLanguage: string;
  };
  paragraphs: BilingualParagraph[];
  insights?: InsightItem[]; // Global insights that reference paragraphs
  summary?: {
    primary: string;
    secondary: string;
  };
  globalAnalysis?: GlobalAnalysis[];
  rawContent?: string; // Original unprocessed content
}

export type DisplayMode = 'both' | 'primary' | 'secondary';
