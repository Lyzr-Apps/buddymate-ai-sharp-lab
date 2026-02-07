import { StudentData, StudyPlanResponse, MotivationResponse } from './types';

export const AGENT_IDS = {
  STUDY_PLAN_COORDINATOR: "69870f4098f17ca88f234318",
  SUBJECT_INTELLIGENCE: "69870ef7fb6f42d9b6b7cbc1",
  COGNITIVE_LOAD: "69870f0dfab98c022744c8aa",
  SCHEDULE_PLANNING: "69870f2498f17ca88f234315",
  MOTIVATION_ADAPTATION: "69870f5a98f17ca88f234319"
};

interface AgentResponse {
  success: boolean;
  response?: {
    status: string;
    result: any;
  };
  error?: string;
}

/**
 * Call an AI agent with a message
 */
export async function callAIAgent(message: string, agentId: string): Promise<AgentResponse> {
  try {
    const response = await fetch('/api/agent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        agent_id: agentId,
      }),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Agent request failed with status ${response.status}`,
      };
    }

    const data = await response.json();

    return {
      success: true,
      response: data,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

/**
 * Format student data for Study Plan Coordinator agent
 */
export function formatStudentDataForAgent(data: StudentData): string {
  const subjectsText = data.subjects.map(s =>
    `Subject: ${s.name}
    - Credits: ${s.credits}
    - Confidence Level: ${s.confidence}/5
    - Strong Areas: ${s.strongAreas.join(', ') || 'None specified'}
    - Weak Areas: ${s.weakAreas.join(', ') || 'None specified'}
    - Target Date: ${s.targetDate}`
  ).join('\n\n');

  return `
Student Profile:
- Name: ${data.profile.name}
- College: ${data.profile.college}
- Branch: ${data.profile.branch}
- Year: ${data.profile.year}
- Email: ${data.profile.email}

Study Time Availability:
- Weekday Hours: ${data.studyTime.weekdayHours} hours/day
- Weekend Hours: ${data.studyTime.weekendHours} hours/day
- Preferred Time: ${data.studyTime.preferredTime}

Subjects:
${subjectsText}

Please create a comprehensive study plan that:
1. Analyzes cognitive load for each subject
2. Creates an optimized weekly schedule
3. Identifies learning dependencies and prerequisites
4. Provides personalized insights and recommendations
5. Allocates time based on confidence levels and weak areas
`.trim();
}

/**
 * Generate initial study plan
 */
export async function generateStudyPlan(studentData: StudentData): Promise<{
  success: boolean;
  data?: StudyPlanResponse;
  error?: string;
}> {
  const message = formatStudentDataForAgent(studentData);
  const result = await callAIAgent(message, AGENT_IDS.STUDY_PLAN_COORDINATOR);

  if (!result.success || !result.response) {
    return {
      success: false,
      error: result.error || 'Failed to generate study plan',
    };
  }

  try {
    // The agent response should contain the study plan data
    // Parse it from the result field
    const studyPlan = result.response.result as StudyPlanResponse;

    return {
      success: true,
      data: studyPlan,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Failed to parse study plan response',
    };
  }
}

/**
 * Refresh study plan with updated confidence levels
 */
export async function refreshStudyPlan(
  updatedSubjects: { subject: string; confidence: number }[],
  currentPlan: StudyPlanResponse
): Promise<{
  success: boolean;
  data?: MotivationResponse;
  error?: string;
}> {
  const confidenceUpdates = updatedSubjects.map(s =>
    `${s.subject}: confidence updated to ${s.confidence}/5`
  ).join('\n');

  const message = `
Current Study Plan Progress:
${confidenceUpdates}

Current Subject Allocations:
${currentPlan.subjectBreakdown.map(s => `${s.subject}: ${s.allocation}`).join('\n')}

Please analyze the progress and provide:
1. Motivational feedback on confidence improvements
2. Recommended schedule adjustments based on new confidence levels
3. Actionable next steps to maintain momentum
4. Encouragement and insights
`.trim();

  const result = await callAIAgent(message, AGENT_IDS.MOTIVATION_ADAPTATION);

  if (!result.success || !result.response) {
    return {
      success: false,
      error: result.error || 'Failed to refresh study plan',
    };
  }

  try {
    const motivationData = result.response.result as MotivationResponse;

    return {
      success: true,
      data: motivationData,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Failed to parse motivation response',
    };
  }
}
