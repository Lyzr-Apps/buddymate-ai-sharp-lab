// Student Profile Types
export interface StudentProfile {
  name: string;
  college: string;
  branch: string;
  year: number;
  email: string;
}

// Subject Types
export interface Subject {
  name: string;
  credits: number;
  confidence: number;
  strongAreas: string[];
  weakAreas: string[];
  targetDate: string;
}

// Study Time Types
export interface StudyTime {
  weekdayHours: number;
  weekendHours: number;
  preferredTime: 'morning' | 'afternoon' | 'evening' | 'night';
}

// Complete Student Data
export interface StudentData {
  profile: StudentProfile;
  subjects: Subject[];
  studyTime: StudyTime;
}

// Study Plan Coordinator Response
export interface SubjectBreakdown {
  subject: string;
  allocation: string;
  hoursPerWeek: number;
  justification: string;
  progressStatus: 'needs-attention' | 'on-track' | 'ahead';
}

export interface UnifiedSchedule {
  weeklyPattern: string;
  totalWeeklyHours: number;
  currentWeekFocus: string;
}

export interface StudyPlanResponse {
  studentProfile: {
    name: string;
    branch: string;
    year: number;
  };
  studyHealthScore: number;
  cognitiveLoadStatus: string;
  focusRecommendation: string;
  subjectBreakdown: SubjectBreakdown[];
  unifiedSchedule: UnifiedSchedule;
  aiInsights: string[];
  nextSteps: string[];
}

// Schedule Planning Response
export interface Session {
  time: string;
  subject: string;
  topic: string;
  duration: string;
  cognitiveLoad: 'low' | 'medium' | 'high';
}

export interface DaySchedule {
  day: string;
  sessions: Session[];
}

export interface WeekSchedule {
  week: number;
  days: DaySchedule[];
}

export interface UpcomingDeadline {
  subject: string;
  targetDate: string;
  daysRemaining: number;
  status: 'on-track' | 'ahead' | 'behind';
}

export interface SchedulePlanningResponse {
  weeklySchedule: WeekSchedule[];
  dailyBreakdown: {
    totalWeeklyHours: number;
    weekdayHours: number;
    weekendHours: number;
    bufferTime: string;
  };
  upcomingDeadlines: UpcomingDeadline[];
}

// Motivation & Adaptation Response
export interface ScheduleAdjustment {
  subject: string;
  oldAllocation: string;
  newAllocation: string;
  reason: string;
}

export interface ProgressAnalysis {
  improvement: string;
  confidenceGrowth: string;
  strengthsIdentified: string[];
  areasToWatch: string[];
}

export interface MotivationResponse {
  motivationalMessage: string;
  progressAnalysis: ProgressAnalysis;
  scheduleAdjustments: {
    recommended: boolean;
    changes: ScheduleAdjustment[];
  };
  actionableNextSteps: string[];
  encouragement: string;
}

// Cognitive Load Response
export interface CognitiveLoadItem {
  subject: string;
  loadLevel: 'low' | 'medium' | 'high';
  mentalEffortScore: number;
  recommendedTimeSlot: string;
  justification: string;
}

export interface CognitiveLoadResponse {
  cognitiveLoadDistribution: CognitiveLoadItem[];
  timeAllocation: Record<string, string>;
  studyLoadBalance: string;
}

// Subject Intelligence Response
export interface Prerequisite {
  subject: string;
  requiredFor: string[];
  foundationalGaps: string[];
  learningSequence: string[];
}

export interface TopicDependency {
  topic: string;
  dependsOn: string[];
  difficulty: 'low' | 'medium' | 'high';
}

export interface SubjectIntelligenceResponse {
  prerequisites: Prerequisite[];
  topicDependencies: TopicDependency[];
  recommendedOrder: string[];
  insights: string;
}

// Combined Dashboard Data
export interface DashboardData {
  studyPlan: StudyPlanResponse;
  schedule: SchedulePlanningResponse;
  studentData: StudentData;
}
