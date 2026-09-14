'use client';

import React from 'react';
import { BookOpen, Calendar, Layers, ArrowLeft, ArrowRight } from 'lucide-react';

interface SignupStepStudentProps {
  formData: {
    branch: string;
    year: string;
    semester: string;
  };
  updateFormData: (data: Partial<SignupStepStudentProps['formData']>) => void;
  onNext: () => void;
  onBack: () => void;
}

const branches = [
  'Computer Science & Engineering',
  'Artificial Intelligence & Machine Learning',
  'Information Technology',
  'Electronics & Communication Engineering',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Design & Interaction Media',
  'Biotechnology & Bioinformatics',
  'Architecture',
  'Business Administration',
  'Other'
];

const academicYears = [
  'Year 1',
  'Year 2',
  'Year 3',
  'Year 4',
  'Postgraduate'
];

const semesters = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8'
];

export default function SignupStepStudent({
  formData,
  updateFormData,
  onNext,
  onBack
}: SignupStepStudentProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Tell us about yourself.
        </h3>
        <p className="text-xs sm:text-sm text-zinc-400">
          Select your engineering branch, academic year, and current semester.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Branch Selection */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
            Engineering Branch / Discipline <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
              <BookOpen className="w-4 h-4" />
            </div>
            <select
              value={formData.branch}
              onChange={(e) => updateFormData({ branch: e.target.value })}
              className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#141a27] border border-white/10 text-sm text-white focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all cursor-pointer appearance-none"
            >
              {branches.map((b) => (
                <option key={b} value={b} className="bg-[#141a27] text-white">
                  {b}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-zinc-500">
              <Layers className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Academic Year Selection */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
            Academic Year <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
            {academicYears.map((yr) => {
              const isSelected = formData.year === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => updateFormData({ year: yr })}
                  className={`py-2 px-1.5 rounded-xl text-xs font-bold transition-all text-center border cursor-pointer ${
                    isSelected
                      ? 'bg-red-600/25 text-white border-red-500 shadow-md shadow-red-600/20'
                      : 'bg-[#141a27] text-zinc-400 border-white/10 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>
        </div>

        {/* Semester Selection */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
            Current Semester <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
              <Calendar className="w-4 h-4" />
            </div>
            <select
              value={formData.semester}
              onChange={(e) => updateFormData({ semester: e.target.value })}
              className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#141a27] border border-white/10 text-sm text-white focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all cursor-pointer appearance-none"
            >
              {semesters.map((s) => (
                <option key={s} value={s} className="bg-[#141a27] text-white">
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-3">
        <button
          type="button"
          onClick={onBack}
          className="w-1/3 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white font-bold text-sm border border-white/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <button
          type="submit"
          className="flex-1 py-3 px-4 rounded-xl bg-[#A7C6B8] hover:bg-[#C2DDD0] text-[#0F1310] font-bold text-sm shadow-lg shadow-[#A7C6B8]/20 border border-[#A7C6B8]/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <span>Continue to Security</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
