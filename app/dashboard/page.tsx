'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  FaChartLine,
  FaBrain,
  FaCalendarCheck,
  FaLightbulb,
  FaSync,
  FaEdit,
  FaArrowLeft,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaSpinner,
} from 'react-icons/fa';
import { StudyPlanResponse, StudentData, Subject } from '@/app/lib/types';
import { refreshStudyPlan } from '@/app/lib/aiAgent';

export default function Dashboard() {
  const router = useRouter();
  const [studyPlan, setStudyPlan] = useState<StudyPlanResponse | null>(null);
  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [showConfidenceModal, setShowConfidenceModal] = useState(false);
  const [updatedConfidence, setUpdatedConfidence] = useState<{ subject: string; confidence: number }[]>([]);
  const [refreshMessage, setRefreshMessage] = useState('');

  useEffect(() => {
    // Load data from localStorage
    const planData = localStorage.getItem('studyPlan');
    const studentInfo = localStorage.getItem('studentData');

    if (!planData || !studentInfo) {
      router.push('/wizard/step1');
      return;
    }

    setStudyPlan(JSON.parse(planData));
    setStudentData(JSON.parse(studentInfo));
  }, [router]);

  const handleRefreshPlan = async () => {
    if (!studyPlan || !updatedConfidence.length) return;

    setLoading(true);
    setRefreshMessage('');

    try {
      const result = await refreshStudyPlan(updatedConfidence, studyPlan);

      if (result.success && result.data) {
        setRefreshMessage(result.data.motivationalMessage);
        setShowConfidenceModal(false);

        // Apply schedule adjustments if recommended
        if (result.data.scheduleAdjustments.recommended) {
          const updatedPlan = { ...studyPlan };
          result.data.scheduleAdjustments.changes.forEach((change) => {
            const subjectIndex = updatedPlan.subjectBreakdown.findIndex(
              (s) => s.subject === change.subject
            );
            if (subjectIndex !== -1) {
              updatedPlan.subjectBreakdown[subjectIndex].allocation = change.newAllocation;
            }
          });
          setStudyPlan(updatedPlan);
          localStorage.setItem('studyPlan', JSON.stringify(updatedPlan));
        }
      }
    } catch (error) {
      console.error('Failed to refresh plan:', error);
    } finally {
      setLoading(false);
    }
  };

  const openConfidenceModal = () => {
    if (!studentData) return;

    setUpdatedConfidence(
      studentData.subjects.map((s) => ({
        subject: s.name,
        confidence: s.confidence,
      }))
    );
    setShowConfidenceModal(true);
  };

  if (!studyPlan || !studentData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <FaSpinner className="text-4xl text-sky-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/')}
                className="text-gray-600 hover:text-gray-800"
              >
                <FaArrowLeft className="text-xl" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Welcome, {studyPlan.studentProfile.name}!
                </h1>
                <p className="text-gray-600">
                  {studyPlan.studentProfile.branch} - Year {studyPlan.studentProfile.year}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={openConfidenceModal}
                className="px-4 py-2 border border-sky-500 text-sky-600 rounded-lg hover:bg-sky-50 transition-colors flex items-center gap-2"
              >
                <FaEdit />
                Update Confidence
              </button>
              <button
                onClick={() => {
                  if (updatedConfidence.length) {
                    handleRefreshPlan();
                  }
                }}
                disabled={loading || !updatedConfidence.length}
                className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <FaSpinner className="animate-spin" /> : <FaSync />}
                Refresh Plan
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Refresh Message */}
        {refreshMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800">{refreshMessage}</p>
          </div>
        )}

        {/* AI Summary Cards Row */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <MetricCard
            icon={<FaChartLine className="text-sky-500 text-3xl" />}
            title="Study Health Score"
            value={`${studyPlan.studyHealthScore}%`}
            color="sky"
          />
          <MetricCard
            icon={<FaBrain className="text-purple-500 text-3xl" />}
            title="Cognitive Load"
            value={studyPlan.cognitiveLoadStatus}
            color="purple"
          />
          <MetricCard
            icon={<FaCalendarCheck className="text-green-500 text-3xl" />}
            title="Weekly Hours"
            value={`${studyPlan.unifiedSchedule.totalWeeklyHours}h`}
            color="green"
          />
          <MetricCard
            icon={<FaLightbulb className="text-yellow-500 text-3xl" />}
            title="Focus Area"
            value={studyPlan.focusRecommendation.split('-')[0]}
            color="yellow"
          />
        </div>

        {/* Weekly Schedule Overview */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Weekly Schedule</h2>
          <div className="bg-sky-50 border border-sky-200 rounded-lg p-4 mb-4">
            <p className="text-sky-800 font-medium">{studyPlan.unifiedSchedule.weeklyPattern}</p>
            <p className="text-sky-600 text-sm mt-2">
              Current Week Focus: {studyPlan.unifiedSchedule.currentWeekFocus}
            </p>
          </div>

          {/* Sample Weekly Grid */}
          <div className="grid grid-cols-7 gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <div key={day} className="text-center">
                <div className="font-bold text-sm text-gray-600 mb-2">{day}</div>
                <div
                  className={`rounded-lg p-3 text-xs ${
                    index < 5
                      ? 'bg-sky-100 border border-sky-300 text-sky-700'
                      : 'bg-green-100 border border-green-300 text-green-700'
                  }`}
                >
                  <FaClock className="mx-auto mb-1" />
                  {index < 5
                    ? `${studentData.studyTime.weekdayHours}h`
                    : `${studentData.studyTime.weekendHours}h`}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subject Breakdown Panel */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Subject Allocation</h2>
          <div className="space-y-4">
            {studyPlan.subjectBreakdown.map((subject) => (
              <SubjectCard key={subject.subject} subject={subject} />
            ))}
          </div>
        </div>

        {/* BuddyMate Insights Panel */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FaLightbulb className="text-yellow-500" />
              AI Insights
            </h2>
            <div className="space-y-3">
              {studyPlan.aiInsights.map((insight, index) => (
                <div key={index} className="bg-sky-50 rounded-lg p-4 border-l-4 border-sky-500">
                  <p className="text-sky-900">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FaCheckCircle className="text-green-500" />
              Next Steps
            </h2>
            <div className="space-y-3">
              {studyPlan.nextSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Subject Progress</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {studentData.subjects.map((subject) => (
              <div key={subject.name} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-gray-800 mb-3">{subject.name}</h3>
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Confidence</span>
                    <span className="font-bold text-sky-600">{subject.confidence}/5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-sky-500 h-2 rounded-full"
                      style={{ width: `${(subject.confidence / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-xs text-gray-600">
                  <p className="mb-1">
                    <strong>Target:</strong> {new Date(subject.targetDate).toLocaleDateString()}
                  </p>
                  {subject.weakAreas.length > 0 && (
                    <p>
                      <strong>Focus:</strong> {subject.weakAreas.slice(0, 2).join(', ')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Confidence Update Modal */}
      {showConfidenceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Update Confidence Levels</h2>
            <div className="space-y-6">
              {updatedConfidence.map((item, index) => (
                <div key={item.subject}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {item.subject}
                  </label>
                  <div className="px-2">
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={item.confidence}
                      onChange={(e) => {
                        const updated = [...updatedConfidence];
                        updated[index].confidence = parseInt(e.target.value);
                        setUpdatedConfidence(updated);
                      }}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
                    />
                    <div className="flex justify-between text-sm text-gray-600 mt-2">
                      <span>Low (1)</span>
                      <span className="font-bold text-sky-600 text-lg">{item.confidence}/5</span>
                      <span>High (5)</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 mt-8">
              <button
                onClick={() => setShowConfidenceModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRefreshPlan}
                disabled={loading}
                className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? <FaSpinner className="animate-spin" /> : 'Update & Refresh'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  icon,
  title,
  value,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: string;
}) {
  const colorClasses = {
    sky: 'border-sky-200 bg-sky-50',
    purple: 'border-purple-200 bg-purple-50',
    green: 'border-green-200 bg-green-50',
    yellow: 'border-yellow-200 bg-yellow-50',
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center gap-4">
        <div>{icon}</div>
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-800 truncate">{value}</p>
        </div>
      </div>
    </div>
  );
}

function SubjectCard({ subject }: { subject: { subject: string; allocation: string; hoursPerWeek: number; justification: string; progressStatus: string } }) {
  const statusColors = {
    'needs-attention': 'bg-orange-100 text-orange-700 border-orange-300',
    'on-track': 'bg-sky-100 text-sky-700 border-sky-300',
    'ahead': 'bg-green-100 text-green-700 border-green-300',
  };

  const statusIcons = {
    'needs-attention': <FaExclamationTriangle className="text-orange-500" />,
    'on-track': <FaClock className="text-sky-500" />,
    'ahead': <FaCheckCircle className="text-green-500" />,
  };

  const allocation = parseInt(subject.allocation);

  return (
    <div className="border border-gray-200 rounded-lg p-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-lg text-gray-800">{subject.subject}</h3>
          <p className="text-sm text-gray-600">{subject.hoursPerWeek} hours/week</p>
        </div>
        <div className="flex items-center gap-2">
          {statusIcons[subject.progressStatus as keyof typeof statusIcons]}
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[subject.progressStatus as keyof typeof statusColors]}`}>
            {subject.progressStatus.replace('-', ' ')}
          </span>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Time Allocation</span>
          <span className="font-bold text-sky-600">{subject.allocation}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-sky-500 h-3 rounded-full transition-all"
            style={{ width: subject.allocation }}
          ></div>
        </div>
      </div>

      <p className="text-sm text-gray-700 bg-gray-50 rounded p-3">{subject.justification}</p>
    </div>
  );
}
