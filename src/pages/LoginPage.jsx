import { useState } from "react";
import {
  HiOutlineMail, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeOff,
  HiOutlineSparkles, HiOutlineCheck, HiOutlineScissors,
} from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";
import { IoLogoWhatsapp } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";

function validate(fields) {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[6-9]\d{9}$/;

  if (!fields.credential.trim()) {
    errors.credential = "Email or mobile number is required.";
  } else if (
    !emailRegex.test(fields.credential) &&
    !phoneRegex.test(fields.credential)
  ) {
    errors.credential = "Enter a valid email address or 10-digit mobile number.";
  }

  if (!fields.password) {
    errors.password = "Password is required.";
  } else if (fields.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [fields, setFields] = useState({ credential: "", password: "" });
  const [errors, setErrors] = useState({});
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // clear field error on type
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    const errs = validate(fields);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    navigate("/dashboard");
  };

  const InputError = ({ msg }) =>
    msg ? (
      <p className="mt-1.5 text-[12px] text-red-500 flex items-center gap-1">
        <span>⚠</span> {msg}
      </p>
    ) : null;

  return (
    <div className="min-h-screen flex flex-col lg:grid lg:grid-cols-2">
      {/* Left Side */}
      <div
        className="hidden lg:flex flex-col items-center justify-center text-white px-12 xl:px-20"
        style={{ background: "linear-gradient(135deg, #734ae4 20%, #8541df 45%, #d495d1 90%)" }}
      >
        <div className="w-24 h-24 xl:w-28 xl:h-28 rounded-full bg-white/20 flex items-center justify-center">
          <HiOutlineScissors className="text-[50px] xl:text-[59px]" />
        </div>

        <h1 className="text-[36px] xl:text-[43px] font-extrabold mt-6">SilaiConnect</h1>

        <p className="mt-3 text-center text-[15px] text-white/90 max-w-[300px]">
          AI-Powered Custom Tailoring at Your Doorstep
        </p>

        <div className="mt-10 space-y-5 w-full max-w-[320px]">
          {[
            { icon: HiOutlineSparkles, text: "AI Design Assistant for Perfect Blouses" },
            { icon: HiOutlineScissors, text: "Connect with Expert Local Tailors" },
            { icon: HiOutlineCheck, text: "Doorstep Pickup & Delivery Service" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Icon className="text-[20px]" />
              </div>
              <span className="text-[14px]">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side */}
      <div
        className="flex items-center justify-center p-4 sm:p-6 lg:p-8 min-h-screen lg:min-h-0"
        style={{ background: "linear-gradient(180deg, #FBF4FB 0%, #FDF6F8 100%)" }}
      >
        <div className="w-full max-w-[440px]">
          {/* Mobile logo */}
          <div className="flex justify-center mb-6 lg:hidden">
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #8B5CF6, #C084FC)" }}
              >
                <HiOutlineScissors className="text-white text-[17px]" />
              </div>
              <h1 className="text-[20px] font-bold">
                <span className="text-[#7C5CFC]">Silai</span>
                <span className="text-[#C9A0F5]">Connect</span>
              </h1>
            </div>
          </div>

          <div className="bg-white rounded-[24px] shadow-xl p-6 sm:p-8 lg:p-9">
            <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717]">
              Welcome Back!
            </h2>
            <p className="text-[#667085] mt-1 text-[13.5px] sm:text-[14.5px]">
              Login to continue your tailoring journey
            </p>

            {/* Global error */}
            {submitError && (
              <div className="mt-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[13px]">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Email / Mobile */}
              <div className="mt-5">
                <label className="text-[13px] sm:text-[13.5px] font-semibold text-[#1A1A1A]">
                  Email or Mobile Number
                </label>
                <div className="mt-1.5 relative">
                  <HiOutlineMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#98A2B3] text-[18px]" />
                  <input
                    name="credential"
                    value={fields.credential}
                    onChange={handleChange}
                    inputMode="email"
                    autoComplete="username"
                    className={`w-full rounded-xl border pl-10 pr-3 py-2.5 text-[14px] outline-none transition ${
                      errors.credential
                        ? "border-red-400 bg-red-50 focus:border-red-400"
                        : "border-[#E4E4E7] focus:border-[#7C5CFC]"
                    }`}
                    placeholder="Enter your email or mobile"
                  />
                </div>
                <InputError msg={errors.credential} />
              </div>

              {/* Password */}
              <div className="mt-4">
                <label className="text-[13px] sm:text-[13.5px] font-semibold text-[#1A1A1A]">
                  Password
                </label>
                <div className="mt-1.5 relative">
                  <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#98A2B3] text-[18px]" />
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={fields.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    className={`w-full rounded-xl border pl-10 pr-10 py-2.5 text-[14px] outline-none transition ${
                      errors.password
                        ? "border-red-400 bg-red-50 focus:border-red-400"
                        : "border-[#E4E4E7] focus:border-[#7C5CFC]"
                    }`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#98A2B3] hover:text-[#7C5CFC] transition"
                  >
                    {showPassword ? <HiOutlineEyeOff size={18} /> : <HiOutlineEye size={18} />}
                  </button>
                </div>
                <InputError msg={errors.password} />
              </div>

              {/* Remember / Forgot */}
              <div className="flex items-center justify-between mt-4">
                <label className="flex items-center gap-2 text-[13px] text-[#475467] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-[#D0D5DD] accent-[#7C5CFC]"
                  />
                  Remember me
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[13px] font-medium text-[#7C5CFC] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-5 rounded-full text-white py-3 text-[15px] font-semibold transition hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg, #7C5CFC 0%, #9333EA 100%)" }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                      <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Logging in…
                  </>
                ) : (
                  "Login to Dashboard"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 mt-5">
              <div className="flex-1 h-px bg-[#E4E4E7]" />
              <span className="text-[12px] text-[#98A2B3] whitespace-nowrap">Or continue with</span>
              <div className="flex-1 h-px bg-[#E4E4E7]" />
            </div>

            {/* Social */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button className="flex items-center justify-center gap-2 border border-[#E4E4E7] rounded-xl py-2.5 text-[13.5px] font-medium hover:bg-gray-50 transition">
                <FcGoogle size={18} />
                Google
              </button>
              <button className="flex items-center justify-center gap-2 border border-[#E4E4E7] rounded-xl py-2.5 text-[13.5px] font-medium hover:bg-gray-50 transition">
                <IoLogoWhatsapp size={18} className="text-[#25D366]" />
                WhatsApp
              </button>
            </div>

            {/* Sign up */}
            <p className="text-center mt-5 text-[13px] text-[#475467]">
              Don&apos;t have an account?{" "}
              <Link to="/join" className="text-[#7C5CFC] font-semibold hover:underline">
                Sign Up Now
              </Link>
            </p>

            {/* Quick access */}
            <div className="mt-5 pt-5 border-t border-[#E4E4E7]">
              <p className="text-center text-[12px] text-[#98A2B3] mb-3">
                Quick access for partners:
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/tailor-login"
                  className="text-center rounded-xl py-2.5 text-[13px] font-semibold text-[#7C5CFC] bg-[#F3EEFF] hover:bg-[#EDE9FE] transition"
                >
                  Tailor Login
                </Link>
                <Link
                  to="/porter-login"
                  className="text-center rounded-xl py-2.5 text-[13px] font-semibold text-[#E89B0C] bg-[#FFF3E0] hover:bg-[#FEF3C7] transition"
                >
                  Porter Login
                </Link>
              </div>
            </div>
          </div>

          <p className="text-center mt-5 text-[13px] text-[#475467]">
            <Link to="/admin" className="hover:text-[#7C5CFC] transition">
              Admin Access →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}