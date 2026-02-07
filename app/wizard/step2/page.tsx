'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaPlus, FaTrash, FaBook } from 'react-icons/fa';
import { Subject } from '@/app/lib/types';

export default function Step2() {
  const router = useRouter();
  const [subjects, setSubjects] = useState<Subject[]>([
    { name: '', credits: 3, confidence: 3, strongAreas: [], weakAreas: [], targetDate: '' },
  ]);

  useEffect(() => {
    // Load existing data from localStorage
    const savedData = localStorage.getItem('subjects');
    if (savedData) {
      setSubjects(JSON.parse(savedData));
    }
  }, []);

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { name: '', credits: 3, confidence: 3, strongAreas: [], weakAreas: [], targetDate: '' },
    ]);
  };

  const removeSubject = (index: number) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  const updateSubject = (index: number, field: keyof Subject, value: any) => {
    const updated = [...subjects];
    updated[index] = { ...updated[index], [field]: value };
    setSubjects(updated);
  };

  const handleNext = () => {
    // Validate subjects
    for (const subject of subjects) {
      if (!subject.name || subject.credits <= 0) {
        alert('Please fill in all subject names and ensure credits are greater than 0');
        return;
      }
    }

    // Save to localStorage
    localStorage.setItem('subjects', JSON.stringify(subjects));
    router.push('/wizard/step3');
  };

  const handleBack = () => {
    // Save current state before going back
    localStorage.setItem('subjects', JSON.stringify(subjects));
    router.push('/wizard/step1');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Step 2 of 4</p>
              <div className="flex gap-2">
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
                <div className="w-16 h-2 bg-sky-500 rounded"></div>
                <div className="w-16 h-2 bg-gray-200 rounded"></div>
                <div className="w-16 h-2 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Subjects & Credits</h1>
          <p className="text-gray-600 mb-8">Add the subjects you want to study</p>

          <div className="space-y-6">
            {subjects.map((subject, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 relative">
                {subjects.length > 1 && (
                  <button
                    onClick={() => removeSubject(index)}
                    className="absolute top-4 right-4 text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Subject Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaBook className="inline mr-2 text-sky-500" />
                      Subject Name
                    </label>
                    <input
                      type="text"
                      value={subject.name}
                      onChange={(e) => updateSubject(index, 'name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none"
                      placeholder="e.g., Data Structures"
                    />
                  </div>

                  {/* Credits */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Credits
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={subject.credits}
                      onChange={(e) => updateSubject(index, 'credits', parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Subject Button */}
          <button
            onClick={addSubject}
            className="mt-6 w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-sky-500 hover:text-sky-500 transition-colors flex items-center justify-center gap-2"
          >
            <FaPlus />
            Add Another Subject
          </button>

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
