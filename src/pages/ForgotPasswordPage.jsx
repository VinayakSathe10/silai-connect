import { useState } from "react";
import { HiArrowLeft, HiMail } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";

const steps = ["Email", "OTP", "New Password"];

export default function ForgotPasswordPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSendOTP = (e) => {
    e.preventDefault();
    if (email) setCurrentStep(1);
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (otp.join("").length === 6) setCurrentStep(2);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (newPassword && newPassword === confirmPassword) {
      navigate("/login");
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0D0B1E 0%, #1A1040 50%, #0D0B1E 100%)" }}
    >
      {/* Background blobs */}
      <div
        className="absolute bottom-[-60px] left-[-60px] w-[240px] h-[240px] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, #4B2C8A 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-[-40px] right-[-40px] w-[280px] h-[280px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #6D3EBF 0%, transparent 70%)" }}
      />

      <div className="w-full max-w-[500px] px-4 relative z-10">
        {/* Back to Login */}
        <Link
          to="/login"
          className="flex items-center gap-2 text-[#A78BFA] hover:text-white transition text-[14px] font-medium mb-5"
        >
          <HiArrowLeft size={16} />
          Back to{" "}
          <span className="text-[#7C5CFC] font-bold">Login</span>
        </Link>

        {/* Step Progress */}
        <div className="flex items-start gap-0 mb-6">
          {steps.map((step, i) => (
            <div key={step} className="flex-1 flex flex-col items-start">
              <div
                className="h-[3px] w-full rounded-full mb-1"
                style={{
                  background:
                    i === 0 && currentStep >= 0
                      ? i <= currentStep
                        ? "linear-gradient(90deg, #C084FC, #7C5CFC)"
                        : "#2D2A4A"
                      : i <= currentStep
                      ? "linear-gradient(90deg, #C084FC, #7C5CFC)"
                      : "#2D2A4A",
                }}
              />
              <span
                className="text-[12px] font-medium"
                style={{ color: i <= currentStep ? "#fff" : "#6B7280" }}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Card */}
        <div
          className="rounded-[20px] p-8"
          style={{ background: "#1E1B3A", border: "1px solid #2D2A4A" }}
        >
          {/* Step 0 — Email */}
          {currentStep === 0 && (
            <>
              <div className="flex justify-center mb-5">
                <div
                  className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
                  }}
                >
                  <HiMail className="text-white text-[24px]" />
                </div>
              </div>

              <h2 className="text-[22px] font-bold text-white text-center">
                Forgot Password?
              </h2>
              <p className="text-[#9CA3AF] text-[13.5px] text-center mt-1.5">
                Enter your email and we'll send a reset OTP
              </p>

              <form onSubmit={handleSendOTP}>
                <div className="mt-6">
                  <label className="text-[13px] font-semibold text-[#D1D5DB] block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl px-4 py-3 text-[14px] text-white placeholder-[#6B7280] outline-none focus:border-[#7C5CFC] transition"
                    style={{
                      background: "#2A2750",
                      border: "1px solid #3D3A6A",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-5 rounded-full py-3 text-[15px] font-semibold text-white transition hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #7C5CFC 0%, #A855F7 100%)",
                  }}
                >
                  Send Reset OTP
                </button>
              </form>
            </>
          )}

          {/* Step 1 — OTP */}
          {currentStep === 1 && (
            <>
              <div className="flex justify-center mb-5">
                <div
                  className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-[24px]"
                  style={{
                    background: "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
                  }}
                >
                  🔐
                </div>
              </div>

              <h2 className="text-[22px] font-bold text-white text-center">
                Enter OTP
              </h2>
              <p className="text-[#9CA3AF] text-[13.5px] text-center mt-1.5">
                We sent a 6-digit code to{" "}
                <span className="text-[#A78BFA]">{email}</span>
              </p>

              <form onSubmit={handleVerifyOTP}>
                <div className="flex gap-2 justify-center mt-6">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="w-11 h-12 text-center text-[18px] font-bold text-white rounded-xl outline-none focus:border-[#7C5CFC] transition"
                      style={{
                        background: "#2A2750",
                        border: "1px solid #3D3A6A",
                      }}
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 rounded-full py-3 text-[15px] font-semibold text-white transition hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #7C5CFC 0%, #A855F7 100%)",
                  }}
                >
                  Verify OTP
                </button>
              </form>
            </>
          )}

          {/* Step 2 — New Password */}
          {currentStep === 2 && (
            <>
              <div className="flex justify-center mb-5">
                <div
                  className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-[24px]"
                  style={{
                    background: "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
                  }}
                >
                  🔒
                </div>
              </div>

              <h2 className="text-[22px] font-bold text-white text-center">
                Set New Password
              </h2>
              <p className="text-[#9CA3AF] text-[13.5px] text-center mt-1.5">
                Choose a strong new password
              </p>

              <form onSubmit={handleResetPassword}>
                <div className="mt-6">
                  <label className="text-[13px] font-semibold text-[#D1D5DB] block mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full rounded-xl px-4 py-3 text-[14px] text-white placeholder-[#6B7280] outline-none focus:border-[#7C5CFC] transition"
                    style={{ background: "#2A2750", border: "1px solid #3D3A6A" }}
                  />
                </div>

                <div className="mt-4">
                  <label className="text-[13px] font-semibold text-[#D1D5DB] block mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full rounded-xl px-4 py-3 text-[14px] text-white placeholder-[#6B7280] outline-none focus:border-[#7C5CFC] transition"
                    style={{ background: "#2A2750", border: "1px solid #3D3A6A" }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 rounded-full py-3 text-[15px] font-semibold text-white transition hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #7C5CFC 0%, #A855F7 100%)",
                  }}
                >
                  Reset Password
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}