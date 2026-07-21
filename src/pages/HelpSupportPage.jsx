import { useState } from "react";
import Layout from "../components/Layout";
import { HiArrowLeft, HiSearch, HiChevronDown, HiChevronUp } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const TOPICS = [
  { emoji:"📋", label:"Orders",       color:"#EDE9FE" },
  { emoji:"🚚", label:"Delivery",     color:"#E0F2FE" },
  { emoji:"💳", label:"Payments",     color:"#ECFDF5" },
  { emoji:"📏", label:"Measurements", color:"#FCE7F3" },
  { emoji:"👤", label:"Account",      color:"#FEF9C3" },
  { emoji:"✨", label:"AI Design",    color:"#F3F0FF" },
];

const FAQS = [
  { q:"How do I place an order?",                  a:"Browse designs or use AI Designer, choose a tailor, submit your measurements and confirm your order. A porter will be assigned for fabric pickup." },
  { q:"Can I cancel my order?",                    a:"You can cancel before fabric pickup. After pickup, cancellation is not available. Visit My Orders to request cancellation." },
  { q:"How long does stitching take?",             a:"Usually 3–7 days depending on design complexity. You can track real-time progress in the Track Order section." },
  { q:"How does doorstep pickup work?",            a:"A trained porter will arrive at your address at your scheduled time, collect your fabric and reference blouse, verify with an OTP, and deliver to the tailor." },
  { q:"Can I track my order in real-time?",        a:"Yes! Use the Track Order page for live status updates, timeline, and porter location tracking." },
  { q:"What payment methods are accepted?",        a:"UPI, Credit/Debit Cards, Net Banking, and Wallet balance. Cash on delivery is not available." },
  { q:"When am I charged for my order?",           a:"Payment is captured at the time of order placement. Refunds are processed within 5–7 business days for eligible cancellations." },
  { q:"How do I save my measurements?",            a:"Go to Profile → Measurements and enter your details. They are auto-filled for future orders." },
  { q:"What if my stitched garment doesn't fit?",  a:"We offer one free alteration within 7 days of delivery. Raise a request from My Orders → Get Help." },
  { q:"How do I reset my password?",               a:"On the login page click Forgot Password, enter your email, verify OTP, and set a new password." },
  { q:"How does the AI Design Assistant work?",    a:"Describe your design in plain text or upload a fabric photo. The AI recommends matching designs, tailors, and provides style suggestions." },
];

export default function HelpSupportPage() {
  const [search,  setSearch]  = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const navigate = useNavigate();

  const filtered = FAQS.filter((f) => f.q.toLowerCase().includes(search.toLowerCase()));

  return (
    <Layout>
      <div className="p-4 sm:p-6 max-w-[700px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="text-[#6B7280] hover:text-[#7C5CFC]"><HiArrowLeft size={20} /></button>
            <h1 className="text-[18px] sm:text-[20px] font-bold text-[#1A1A1A]">Help & Support</h1>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-[12.5px] font-semibold hover:opacity-90 transition"
            style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
            💬 Live Chat
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <HiSearch size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search help topics..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E4E4E7] text-[13.5px] outline-none focus:border-[#7C5CFC] bg-white transition" />
        </div>

        {/* Topics */}
        <div className="mb-6">
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-3">Browse by Topic</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {TOPICS.map((t) => (
              <button key={t.label} className="flex flex-col items-center gap-1.5 p-3 rounded-2xl hover:shadow-sm transition" style={{ background: t.color }}>
                <span className="text-[22px]">{t.emoji}</span>
                <span className="text-[11px] font-semibold text-[#374151]">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-6">
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-3">Frequently Asked Questions</p>
          <div className="space-y-2">
            {filtered.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#F0E8F8] overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-gray-50 transition">
                  <span className="text-[13px] font-semibold text-[#1A1A1A] pr-2">{f.q}</span>
                  {openFaq === i ? <HiChevronUp size={16} className="text-[#7C5CFC] shrink-0" /> : <HiChevronDown size={16} className="text-[#9CA3AF] shrink-0" />}
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-[12.5px] text-[#6B7280] leading-relaxed border-t border-[#F0E8F8] pt-3">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-3">Contact Us</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { emoji:"💬", label:"Live Chat",    sub:"Avg. reply: 2 min",             color:"#EDE9FE", c:"#7C5CFC" },
              { emoji:"📞", label:"Call Support", sub:"Mon–Sat, 9AM–9PM",             color:"#ECFDF5", c:"#10B981" },
              { emoji:"✉️", label:"Email Us",     sub:"support@silaiconnect.com",      color:"#FEF9C3", c:"#F59E0B" },
            ].map((c) => (
              <button key={c.label} className="flex items-center gap-3 p-3.5 rounded-2xl hover:shadow-sm transition text-left" style={{ background: c.color }}>
                <span className="text-[22px]">{c.emoji}</span>
                <div>
                  <p className="text-[13px] font-bold" style={{ color: c.c }}>{c.label}</p>
                  <p className="text-[11px] text-[#6B7280]">{c.sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}