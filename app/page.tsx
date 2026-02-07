'use client';

import Link from 'next/link';
import { FaBrain, FaCalendarAlt, FaChartLine, FaLightbulb } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-sky-500 to-sky-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">BuddyMate AI Study Planner</h1>
            <p className="text-xl mb-8 text-sky-100 max-w-3xl mx-auto">
              Your intelligent study companion that creates personalized, adaptive learning schedules
              based on your confidence levels, cognitive load, and target deadlines.
            </p>
            <Link href="/wizard/step1">
              <button className="bg-white text-sky-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-sky-50 transition-colors shadow-lg">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Choose BuddyMate?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<FaBrain className="text-sky-500 text-4xl" />}
            title="Smart Analysis"
            description="AI analyzes your confidence levels and weak areas to prioritize what matters most."
          />
          <FeatureCard
            icon={<FaCalendarAlt className="text-sky-500 text-4xl" />}
            title="Adaptive Planning"
            description="Dynamic schedules that adjust to your progress and learning pace."
          />
          <FeatureCard
            icon={<FaChartLine className="text-sky-500 text-4xl" />}
            title="Cognitive Balancing"
            description="Distributes study load based on mental effort and optimal time slots."
          />
          <FeatureCard
            icon={<FaLightbulb className="text-sky-500 text-4xl" />}
            title="Learning Optimization"
            description="Identifies prerequisites and topic dependencies for efficient learning."
          />
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <StepCard
              number={1}
              title="Create Profile"
              description="Enter your basic information and academic details."
            />
            <StepCard
              number={2}
              title="Add Subjects"
              description="List subjects with credits and target dates."
            />
            <StepCard
              number={3}
              title="Set Availability"
              description="Define your available study hours and preferences."
            />
            <StepCard
              number={4}
              title="Get Your Plan"
              description="AI generates your personalized study schedule."
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Ready to Transform Your Study Routine?
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          Join students who study smarter, not harder.
        </p>
        <Link href="/wizard/step1">
          <button className="bg-sky-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-sky-600 transition-colors shadow-lg">
            Create Your Study Plan
          </button>
        </Link>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            BuddyMate AI Study Planner - Powered by Advanced AI Agents
          </p>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">{title}</h3>
      <p className="text-gray-600 text-center">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="bg-sky-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
        {number}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
