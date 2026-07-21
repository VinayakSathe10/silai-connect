import { useState } from "react";
import Layout from "../components/Layout";
import { HiPaperAirplane, HiUpload } from "react-icons/hi";

const SUGGESTIONS = [
  "Simple blouse for daily wear",
  "Bridal blouse with heavy work",
  "Modern office wear blouse",
  "Party wear with backless design",
];

const TRENDING = [
  { emoji: "🌸", name: "Puff Sleeve Design", sub: "Popular choice" },
  { emoji: "✨", name: "Backless Pattern",   sub: "Popular choice" },
  { emoji: "💎", name: "Pearl Work Blouse",  sub: "Popular choice" },
];

export default function AIDesignerPage() {
  const [messages, setMessages] = useState([
    { from: "ai", text: "Hello! I'm your AI design assistant. I can help you create the perfect blouse design. Describe what you're looking for, or upload a photo of your fabric for personalized recommendations!" },
  ]);
  const [input, setInput] = useState("");
  const [sleeve, setSleeve] = useState("Any");
  const [neck, setNeck]   = useState("Any");
  const [occasion, setOccasion] = useState("Any");
  const [styles, setStyles] = useState({ Traditional: false, Modern: false, Fusion: false });

  const send = (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: "user", text }, { from: "ai", text: "Great choice! Let me find the best designs matching your description. Give me a moment... 🎨" }]);
    setInput("");
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row h-full min-h-screen">
        {/* Chat */}
        <div className="flex-1 flex flex-col p-4 sm:p-6">
          {/* Messages */}
          <div className="flex-1 space-y-4 mb-4 overflow-y-auto">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.from === "user" ? "justify-end" : ""}`}>
                {m.from === "ai" && (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[14px]" style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>🤖</div>
                )}
                <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-[13.5px] leading-relaxed ${m.from === "ai" ? "bg-white text-[#374151] border border-[#F0E8F8]" : "text-white"}`}
                  style={m.from === "user" ? { background: "linear-gradient(135deg,#7C5CFC,#A855F7)" } : {}}>
                  {m.from === "ai" && <p className="text-[10px] font-bold text-[#7C5CFC] mb-1">AI Assistant</p>}
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Suggestions */}
          <div className="mb-3">
            <p className="text-[11px] text-[#9CA3AF] mb-2">Try these:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)}
                  className="text-[11.5px] px-3 py-1.5 rounded-full border border-[#E4E4E7] hover:border-[#7C5CFC] hover:text-[#7C5CFC] transition bg-white">
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 bg-white rounded-2xl border border-[#E4E4E7] px-4 py-3 focus-within:border-[#7C5CFC] transition">
            <HiUpload size={16} className="text-[#9CA3AF] shrink-0" />
            <input
              value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Describe your dream design..."
              className="flex-1 text-[14px] outline-none text-[#374151] placeholder-[#9CA3AF]"
            />
            <button onClick={() => send(input)} className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 hover:opacity-90 transition"
              style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
              <HiPaperAirplane size={14} className="text-white rotate-90" />
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full lg:w-[280px] xl:w-[300px] p-4 sm:p-6 space-y-5 border-t lg:border-t-0 lg:border-l border-[#F0E8F8]">
          {/* Upload Fabric */}
          <div>
            <p className="text-[13.5px] font-bold text-[#1A1A1A] mb-3 flex items-center gap-2">🖼️ Upload Your Fabric</p>
            <div className="border-2 border-dashed border-[#D1C4FE] rounded-2xl p-6 flex flex-col items-center gap-2 cursor-pointer hover:bg-purple-50 transition">
              <HiUpload size={24} className="text-[#9CA3AF]" />
              <p className="text-[12.5px] font-medium text-[#6B7280]">Click to upload fabric</p>
              <p className="text-[10.5px] text-[#9CA3AF]">PNG, JPG up to 10MB</p>
            </div>
          </div>

          {/* Design Preferences */}
          <div>
            <p className="text-[13.5px] font-bold text-[#1A1A1A] mb-3">Design Preferences</p>
            <div className="space-y-3">
              {[["Sleeve Type", sleeve, setSleeve, ["Any","Sleeveless","Short Sleeve","3/4 Sleeve","Full Sleeve","Puff Sleeve"]],
                ["Neck Design",  neck,   setNeck,   ["Any","Round Neck","Boat Neck","Square Neck","V Neck","Halter Neck"]],
                ["Occasion",  occasion, setOccasion, ["Any","Daily Wear","Office Wear","Party Wear","Bridal","Festive"]]
              ].map(([label, val, setter, opts]) => (
                <div key={label}>
                  <p className="text-[11.5px] font-semibold text-[#374151] mb-1.5">{label}</p>
                  <div className="relative">
                    <select value={val} onChange={(e) => setter(e.target.value)}
                      className="w-full appearance-none border border-[#E4E4E7] rounded-xl px-3 py-2 text-[13px] outline-none focus:border-[#7C5CFC] bg-white text-[#374151] pr-8">
                      {opts.map((o) => <option key={o}>{o}</option>)}
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[10px] pointer-events-none">▼</span>
                  </div>
                </div>
              ))}

              <div>
                <p className="text-[11.5px] font-semibold text-[#374151] mb-1.5">Style</p>
                <div className="flex gap-3">
                  {Object.keys(styles).map((s) => (
                    <label key={s} className="flex items-center gap-1.5 cursor-pointer text-[12px] text-[#374151]">
                      <input type="checkbox" checked={styles[s]} onChange={() => setStyles((p) => ({ ...p, [s]: !p[s] }))} className="accent-[#7C5CFC]" />
                      {s}
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full py-2.5 rounded-full text-white text-[13px] font-semibold hover:opacity-90 transition"
                style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
                Apply Filters
              </button>
            </div>
          </div>

          {/* Trending */}
          <div>
            <p className="text-[13.5px] font-bold text-[#1A1A1A] mb-3">Trending This Week</p>
            <div className="space-y-3">
              {TRENDING.map((t) => (
                <div key={t.name} className="flex items-center gap-3 cursor-pointer hover:bg-purple-50 p-2 rounded-xl transition">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-[18px] shrink-0" style={{ background: "#EDE9FE" }}>{t.emoji}</div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#1A1A1A]">{t.name}</p>
                    <p className="text-[11px] text-[#9CA3AF]">{t.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}