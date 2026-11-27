export type PageId =
  | 'home'
  | 'knowledge'
  | 'gallery'
  | 'cinema'
  | 'timeline'
  | 'map'
  | 'documents'
  | 'activities'
  | 'quiz'
  | 'team';

export type FrontTopic = 'all' | 'tay-nam' | 'phia-bac' | 'bien-dao' | 'y-nghia';

export interface ChapterSection {
  id: string;
  heading: string;
  paragraphs: string[];
  keywords: string[];
  bulletPoints?: string[];
}

export interface QuickQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterData {
  id: string;
  number: number;
  title: string;
  period: string;
  topic: FrontTopic;
  summary: string;
  readTimeMinutes: number;
  imageUrl: string;
  imageCaption: string;
  imageSource: string;
  sections: ChapterSection[];
  rememberPoints: string[];
  expandedTitle: string;
  expandedContent: string;
  quickCheck: QuickQuestion[];
}

export interface HistoricalPhoto {
  id: string;
  title: string;
  caption: string;
  dateOrPeriod: string;
  location: string;
  topic: Exclude<FrontTopic, 'all' | 'y-nghia'>;
  imageUrl: string;
  sourceName: string;
  sourceUrl: string;
  author: string;
  license: string;
  categoryLabel: 'Ảnh tư liệu / di tích thực tế';
}

export interface DocumentaryVideo {
  id: string;
  title: string;
  youtubeId: string;
  youtubeUrl: string;
  channel: string;
  topic: Exclude<FrontTopic, 'all' | 'y-nghia'>;
  durationHint: string;
  summary: string;
  questions: {
    question: string;
    suggestedAnswer: string;
  }[];
}

export interface HistoricalDocument {
  id: string;
  title: string;
  codeOrType: string;
  authorOrIssuer: string;
  date: string;
  sourceCitation: string;
  sourceUrl?: string;
  topic: FrontTopic;
  excerpt: string;
  keywords: string[];
  context: string;
  historicalValue: string;
  analysisQuestions: {
    question: string;
    suggestedAnswer: string;
  }[];
}

export interface TimelineEvent {
  id: string;
  dateLabel: string;
  sortOrder: number;
  title: string;
  topic: Exclude<FrontTopic, 'all' | 'y-nghia'>;
  isMajor: boolean;
  shortDesc: string;
  detailDesc: string;
  significance: string;
  imageUrl?: string;
  imageCaption?: string;
}

export interface MapLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  topic: Exclude<FrontTopic, 'all' | 'y-nghia'>;
  period: string;
  shortEvent: string;
  geographyDetail: string;
  strategicSignificance: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'tf';
  topic: Exclude<FrontTopic, 'all'>;
  level: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  deliverables: string;
  progress: number;
}

export interface ReferenceItem {
  category: 'SGK' | 'Văn kiện & Tài liệu' | 'Hình ảnh' | 'Video' | 'Bản đồ';
  title: string;
  detail: string;
  url?: string;
}
