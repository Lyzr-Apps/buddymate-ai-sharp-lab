'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaCalendar, FaLightbulb, FaExclamationCircle, FaSpinner } from 'react-icons/fa';
import { Subject, StudentData } from '@/app/lib/types';
import { generateStudyPlan } from '@/app/lib/aiAgent';

export default function Step4() {
  const router = useRouter();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Load subjects from localStorage
    const savedData = localStorage.getItem('subjects');
    if (savedData) {
      const parsedSubjects: Subject[] = JSON.parse(savedData);
      setSubjects(parsedSubjects);
    } else {
      router.push('/wizard/step2');
    }
  }, [router]);

  const updateSubject = (index: number, field: keyof Subject, value: any) => {
    const updated = [...subjects];
    updated[index] = { ...updated[index], [field]: value };
    setSubjects(updated);
  };

  const addTag = (index: number, field: 'strongAreas' | 'weakAreas', tag: string) => {
    if (!tag.trim()) return;
    const updated = [...subjects];
    const currentTags = updated[index][field];
    if (!currentTags.includes(tag.trim())) {
      updated[index] = {
        ...updated[index],
        [field]: [...currentTags, tag.trim()],
      };
      setSubjects(updated);
    }
  };

  const removeTag = (index: number, field: 'strongAreas' | 'weakAreas', tag: string) => {
    const updated = [...subjects];
    updated[index] = {
      ...updated[index],
      [field]: updated[index][field].filter((t) => t !== tag),
    };
    setSubjects(updated);
  };

  const handleGeneratePlan = async () => {
    // Validate all fields
    for (const subject of subjects) {
      if (!subject.targetDate) {
        setError('Please set target dates for all subjects');
        return;
      }
    }

    setLoading(true);
    setError('');

    try {
      // Get all data from localStorage
      const profileData = localStorage.getItem('studentProfile');
      const studyTimeData = localStorage.getItem('studyTime');

      if (!profileData || !studyTimeData) {
        setError('Missing profile or study time data. Please go back and complete all steps.');
        setLoading(false);
        return;
      }

      const studentData: StudentData = {
        profile: JSON.parse(profileData),
        subjects: subjects,
        studyTime: JSON.parse(studyTimeData),
      };

      // Save updated subjects
      localStorage.setItem('subjects', JSON.stringify(subjects));

      // Call AI agent to generate study plan
      const result = await generateStudyPlan(studentData);

      if (result.success && result.data) {
        // Save study plan and student data to localStorage
        localStorage.setItem('studyPlan', JSON.stringify(result.data));
        localStorage.setItem('studentData', JSON.stringify(studentData));

        // Navigate to dashboard
        router.push('/dashboard');
      } else {
        setError(result.error || 'Failed to generate study plan. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    localStorage.setItem('subjects', JSON.stringify(subjects));
    router.push('/wizard/step3');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Step 4 of 4</p>
              <div className="flex gap-2">
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Subject Details</h1>
          <p className="text-gray-600 mb-8">Provide target dates, confidence levels, and areas of focus</p>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <FaExclamationCircle className="text-red-500 mt-1 flex-shrink-0" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <div className="space-y-8">
            {subjects.map((subject, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">{subject.name}</h3>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-6">
                    {/* Target Date */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaCalendar className="inline mr-2 text-sky-500" />
                        Target Completion Date
                      </label>
                      <input
                        type="date"
                        value={subject.targetDate}
                        onChange={(e) => updateSubject(index, 'targetDate', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    {/* Confidence Level */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">
                        Current Confidence Level
                      </label>
                      <div className="px-2">
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={subject.confidence}
                          onChange={(e) => updateSubject(index, 'confidence', parseInt(e.target.value))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
                        />
                        <div className="flex justify-between text-sm text-gray-600 mt-2">
                          <span>Low (1)</span>
                          <span className="font-bold text-sky-600 text-lg">{subject.confidence}/5</span>
                          <span>High (5)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    {/* Strong Areas */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaLightbulb className="inline mr-2 text-green-500" />
                        Strong Areas
                      </label>
                      <TagInput
                        tags={subject.strongAreas}
                        onAdd={(tag) => addTag(index, 'strongAreas', tag)}
                        onRemove={(tag) => removeTag(index, 'strongAreas', tag)}
                        placeholder="e.g., Arrays, Sorting"
                        color="green"
                      />
                    </div>

                    {/* Weak Areas */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaExclamationCircle className="inline mr-2 text-orange-500" />
                        Weak Areas (Need Focus)
                      </label>
                      <TagInput
                        tags={subject.weakAreas}
                        onAdd={(tag) => addTag(index, 'weakAreas', tag)}
                        onRemove={(tag) => removeTag(index, 'weakAreas', tag)}
                        placeholder="e.g., Trees, Graphs"
                        color="orange"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handleBack}
              disabled={loading}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>
            <button
              onClick={handleGeneratePlan}
              disabled={loading}
              className="px-8 py-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Generating Plan...
                </>
              ) : (
                'Generate My Study Plan'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TagInput({
  tags,
  onAdd,
  onRemove,
  placeholder,
  color,
}: {
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
  placeholder: string;
  color: 'green' | 'orange';
}) {
  const [input, setInput] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault();
      onAdd(input);
      setInput('');
    }
  };

  const colorClasses = {
    green: 'bg-green-100 text-green-700 border-green-300',
    orange: 'bg-orange-100 text-orange-700 border-orange-300',
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none"
        placeholder={placeholder}
      />
      <p className="text-xs text-gray-500 mt-1">Press Enter to add</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {tags.map((tag) => (
          <span
            key={tag}
            className={`px-3 py-1 rounded-full text-sm border ${colorClasses[color]} flex items-center gap-2`}
          >
            {tag}
            <button onClick={() => onRemove(tag)} className="hover:opacity-70">
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
