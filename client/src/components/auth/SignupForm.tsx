'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, User, BookOpen, Shield, Mail } from 'lucide-react';
import SignupStepAccount from './SignupStepAccount';
import SignupStepStudent from './SignupStepStudent';
import SignupStepSecurity from './SignupStepSecurity';
import OTPVerification from './OTPVerification';
import { useAuth } from '@/context/AuthContext';

interface SignupFormProps {
  onSwitchToLogin?: () => void;
  onSuccess?: () => void;
}

const steps = [
  { id: 1, name: 'Account', icon: User },
  { id: 2, name: 'Student', icon: BookOpen },
  { id: 3, name: 'Security', icon: Shield },
  { id: 4, name: 'Verify', icon: Mail },
];

export default function SignupForm({ onSwitchToLogin, onSuccess }: SignupFormProps) {
  const { register, sendOTP } = useAuth();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [devOtp, setDevOtp] = useState<string>('');

  const [formData, setFormData] = useState({
    fullName: '',
    rollNumber: '',
    universityEmail: '',
    personalEmail: '',
    phoneCountryCode: '+91',
    phoneNumber: '',
    branch: 'Computer Science & Engineering',
    year: '3rd Year',
    semester: 'Semester 5',
    password: '',
    confirmPassword: '',
  });

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setError('');
  };

  // Step 1 Validation -> Go to Step 2
  const handleStep1Next = () => {
    setError('');
    const { fullName, rollNumber, universityEmail, personalEmail, phoneNumber } = formData;

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!rollNumber.trim()) {
      setError('Please enter your university roll number.');
      return;
    }
    if (!universityEmail.trim() || !universityEmail.includes('@')) {
      setError('Please enter a valid university email address.');
      return;
    }
    if (!personalEmail.trim() || !personalEmail.includes('@')) {
      setError('Please enter a valid personal email for 2FA verification.');
      return;
    }
    if (personalEmail.trim().toLowerCase() === universityEmail.trim().toLowerCase()) {
      setError('Personal email must be different from your university email.');
      return;
    }
    if (!phoneNumber.trim()) {
      setError('Please enter your contact phone number.');
      return;
    }

    setDirection(1);
    setCurrentStep(2);
  };

  // Step 2 Validation -> Go to Step 3
  const handleStep2Next = () => {
    setError('');
    setDirection(1);
    setCurrentStep(3);
  };

  // Step 3 Validation -> Dispatch OTP and Go to Step 4
  const handleStep3Next = async () => {
    setError('');
    setLoading(true);

    try {
      const res = await sendOTP(formData.personalEmail.trim().toLowerCase(), 'registration');
      if (res?.data?.dev_otp) {
        setDevOtp(res.data.dev_otp);
      }
      setDirection(1);
      setCurrentStep(4);
    } catch (err: any) {
      setError(err.message || 'Failed to dispatch verification code to personal email.');
    } finally {
      setLoading(false);
    }
  };

  // Step 4 Resend OTP
  const handleResendOTP = async () => {
    const res = await sendOTP(formData.personalEmail.trim().toLowerCase(), 'registration');
    if (res?.data?.dev_otp) {
      setDevOtp(res.data.dev_otp);
    }
  };

  // Step 4 Verify OTP & Create Account
  const handleVerifyAndRegister = async (otpCode: string) => {
    setError('');
    setLoading(true);

    try {
      await register({
        name: formData.fullName.trim(),
        full_name: formData.fullName.trim(),
        roll_number: formData.rollNumber.trim().toUpperCase(),
        student_id: formData.rollNumber.trim().toUpperCase(),
        university_email: formData.universityEmail.trim().toLowerCase(),
        email: formData.universityEmail.trim().toLowerCase(),
        personal_email: formData.personalEmail.trim().toLowerCase(),
        phone_number: `${formData.phoneCountryCode} ${formData.phoneNumber.trim()}`,
        branch: formData.branch,
        year: formData.year,
        semester: formData.semester,
        password: formData.password,
        otp: otpCode,
        bio: 'UConnect community member',
      });

      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please verify your details.');
    } finally {
      setLoading(false);
    }
  };

  const handleStepBack = () => {
    setError('');
    setDirection(-1);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 30 : -30,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 30 : -30,
      opacity: 0,
    }),
  };

  return (
    <div className="w-full">
      {/* Multi-Step Progress Indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between relative">
          {/* Background Connecting Bar */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2 z-0" />
          {/* Active Fill Bar */}
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-[#A7C6B8] -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((step) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;

            return (
              <div key={step.id} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                    isCompleted
                      ? 'bg-[#1D3028] text-[#A7C6B8] border border-[#A7C6B8]/40 shadow-md shadow-black/40'
                      : isActive
                      ? 'bg-[#1D3028] text-[#EDF0EF] border-2 border-[#A7C6B8] shadow-lg shadow-[#A7C6B8]/20'
                      : 'bg-[#16211C] text-[#5B615C] border border-white/10'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                </div>
                <span
                  className={`text-[10px] sm:text-[11px] font-semibold mt-1 transition-colors ${
                    isActive ? 'text-[#EDF0EF]' : isCompleted ? 'text-[#A7C6B8]' : 'text-[#5B615C]'
                  }`}
                >
                  {step.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content Transition */}
      <div className="relative min-h-[360px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {currentStep === 1 && (
              <SignupStepAccount
                formData={formData}
                updateFormData={updateFormData}
                onNext={handleStep1Next}
                error={error}
              />
            )}

            {currentStep === 2 && (
              <SignupStepStudent
                formData={formData}
                updateFormData={updateFormData}
                onNext={handleStep2Next}
                onBack={handleStepBack}
              />
            )}

            {currentStep === 3 && (
              <SignupStepSecurity
                formData={formData}
                updateFormData={updateFormData}
                onNext={handleStep3Next}
                onBack={handleStepBack}
                loading={loading}
                error={error}
              />
            )}

            {currentStep === 4 && (
              <OTPVerification
                email={formData.personalEmail}
                onVerify={handleVerifyAndRegister}
                onResend={handleResendOTP}
                onBack={handleStepBack}
                loading={loading}
                error={error}
                devOtp={devOtp}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Switch to Login Link */}
      <div className="mt-5 pt-4 border-t border-white/10 text-center">
        <p className="text-xs text-zinc-400 font-medium">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-[#A7C6B8] hover:text-[#C2DDD0] font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            Sign in →
          </button>
        </p>
      </div>
    </div>
  );
}
