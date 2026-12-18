import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, User, BookOpen, Shield, Mail } from "lucide-react";
import SignupStepAccount from "./SignupStepAccount";
import SignupStepStudent from "./SignupStepStudent";
import SignupStepSecurity from "./SignupStepSecurity";
import OTPVerification from "./OTPVerification";
import { useAuth } from "@/context/AuthContext";

const STEPS = [
  { id: 1, name: "Account", icon: User },
  { id: 2, name: "Student", icon: BookOpen },
  { id: 3, name: "Security", icon: Shield },
  { id: 4, name: "Verify", icon: Mail },
];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 30 : -30, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir < 0 ? 30 : -30, opacity: 0 }),
};

export default function SignupForm({ onSwitchToLogin, onSuccess }) {
  const { register, sendOTP } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    rollNumber: "",
    universityEmail: "",
    personalEmail: "",
    phoneCountryCode: "+91",
    phoneNumber: "",
    branch: "Computer Science & Engineering",
    year: "3rd Year",
    semester: "Semester 5",
    password: "",
    confirmPassword: "",
  });

  const updateFormData = (data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setError("");
  };

  const handleStep1Next = () => {
    setError("");
    const { fullName, rollNumber, universityEmail, personalEmail, phoneNumber } = formData;
    if (!fullName.trim()) return setError("Please enter your full name.");
    if (!rollNumber.trim()) return setError("Please enter your university roll number.");
    if (!universityEmail.trim() || !universityEmail.includes("@")) return setError("Please enter a valid university email address.");
    if (!personalEmail.trim() || !personalEmail.includes("@")) return setError("Please enter a valid personal email for 2FA verification.");
    if (personalEmail.trim().toLowerCase() === universityEmail.trim().toLowerCase()) {
      return setError("Personal email must be different from your university email.");
    }
    if (!phoneNumber.trim()) return setError("Please enter your contact phone number.");

    setDirection(1);
    setCurrentStep(2);
  };

  const handleStep2Next = () => {
    setError("");
    setDirection(1);
    setCurrentStep(3);
  };

  const handleStep3Next = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await sendOTP(formData.personalEmail.trim().toLowerCase(), "registration");
      if (res?.data?.dev_otp) setDevOtp(res.data.dev_otp);
      setDirection(1);
      setCurrentStep(4);
    } catch (err) {
      setError(err.message || "Failed to dispatch verification code to personal email.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    const res = await sendOTP(formData.personalEmail.trim().toLowerCase(), "registration");
    if (res?.data?.dev_otp) setDevOtp(res.data.dev_otp);
  };

  const handleVerifyAndRegister = async (otpCode) => {
    setError("");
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
        bio: "UConnect community member",
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || "Registration failed. Please verify your details.");
    } finally {
      setLoading(false);
    }
  };

  const handleStepBack = () => {
    setError("");
    setDirection(-1);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-[#C90012] -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          />
          {STEPS.map((step) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;
            return (
              <div key={step.id} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                    isCompleted
                      ? "bg-[#171717] text-[#C90012] border border-[#C90012]/40 shadow-md shadow-black/40"
                      : isActive
                      ? "bg-[#171717] text-[#FFFFFF] border-2 border-[#C90012] shadow-lg shadow-[#C90012]/20"
                      : "bg-[#111111] text-[#5B615C] border border-white/10"
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                </div>
                <span
                  className={`text-[10px] sm:text-[11px] font-semibold mt-1 transition-colors ${
                    isActive ? "text-[#FFFFFF]" : isCompleted ? "text-[#C90012]" : "text-[#5B615C]"
                  }`}
                >
                  {step.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative min-h-[360px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {currentStep === 1 && (
              <SignupStepAccount formData={formData} updateFormData={updateFormData} onNext={handleStep1Next} error={error} />
            )}
            {currentStep === 2 && (
              <SignupStepStudent formData={formData} updateFormData={updateFormData} onNext={handleStep2Next} onBack={handleStepBack} />
            )}
            {currentStep === 3 && (
              <SignupStepSecurity formData={formData} updateFormData={updateFormData} onNext={handleStep3Next} onBack={handleStepBack} loading={loading} error={error} />
            )}
            {currentStep === 4 && (
              <OTPVerification email={formData.personalEmail} onVerify={handleVerifyAndRegister} onResend={handleResendOTP} onBack={handleStepBack} loading={loading} error={error} devOtp={devOtp} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 text-center">
        <p className="text-xs text-zinc-400 font-medium">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-[#C90012] hover:text-[#A8000D] font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            Sign in â†’
          </button>
        </p>
      </div>
    </div>
  );
}

