'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaClock, FaSun, FaMoon } from 'react-icons/fa';
import { StudyTime } from '@/app/lib/types';

export default function Step3() {
  const router = useRouter();
  const [formData, setFormData] = useState<StudyTime>({
    weekdayHours: 3,
    weekendHours: 6,
    preferredTime: 'night',
  });

  useEffect(() => {
    // Load existing data from localStorage
    const savedData = localStorage.getItem('studyTime');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleNext = () => {
    // Save to localStorage
    localStorage.setItem('studyTime', JSON.stringify(formData));
    router.push('/wizard/step4');
  };

  const handleBack = () => {
    // Save current state before going back
    localStorage.setItem('studyTime', JSON.stringify(formData));
    router.push('/wizard/step2');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Step 3 of 4</p>
              <div className="flex gap-2">
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
                <div className="w-16 h-2 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Study Time Availability</h1>
          <p className="text-gray-600 mb-8">Tell us how much time you can dedicate to studying</p>

          <div className="space-y-8">
            {/* Weekday Hours */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                <FaClock className="inline mr-2 text-sky-500" />
                Weekday Study Hours (per day)
              </label>
              <div className="px-2">
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={formData.weekdayHours}
                  onChange={(e) => setFormData(prev => ({ ...prev, weekdayHours: parseInt(e.target.value) }))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>1 hour</span>
                  <span className="font-bold text-sky-600 text-lg">{formData.weekdayHours} hours</span>
                  <span>12 hours</span>
                </div>
              </div>
            </div>

            {/* Weekend Hours */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Weekend Study Hours (per day)
              </label>
              <div className="px-2">
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={formData.weekendHours}
                  onChange={(e) => setFormData(prev => ({ ...prev, weekendHours: parseInt(e.target.value) }))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>1 hour</span>
                  <span className="font-bold text-sky-600 text-lg">{formData.weekendHours} hours</span>
                  <span>12 hours</span>
                </div>
              </div>
            </div>

            {/* Preferred Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                When do you study best?
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(['morning', 'afternoon', 'evening', 'night'] as const).map((time) => (
                  <button
                    key={time}
                    onClick={() => setFormData(prev => ({ ...prev, preferredTime: time }))}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.preferredTime === time
                        ? 'border-sky-500 bg-sky-50 text-sky-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      {time === 'morning' && <FaSun className="text-2xl text-yellow-500" />}
                      {time === 'afternoon' && <FaSun className="text-2xl text-orange-500" />}
                      {time === 'evening' && <FaSun className="text-2xl text-orange-600" />}
                      {time === 'night' && <FaMoon className="text-2xl text-indigo-500" />}
                      <span className="capitalize font-medium">{time}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-sky-50 border border-sky-200 rounded-lg p-6">
              <h3 className="font-bold text-sky-800 mb-2">Weekly Study Time Summary</h3>
              <p className="text-sky-700">
                Total: <strong>{formData.weekdayHours * 5 + formData.weekendHours * 2} hours per week</strong>
              </p>
              <p className="text-sm text-sky-600 mt-2">
                ({formData.weekdayHours} hrs × 5 weekdays + {formData.weekendHours} hrs × 2 weekend days)
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handleBack}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors font-medium"
            >
              Next Step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
