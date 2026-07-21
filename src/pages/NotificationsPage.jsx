import { useState } from "react";
import Layout from "../components/Layout";
import { HiArrowLeft } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const NOTIFS = [
  { id:1, icon:"✅", title:"Order Confirmed! 🎉",      time:"2 min ago",  order:"ORD-2024-007", unread:true,  color:"#ECFDF5", msg:"Your order ORD-2024-007 for Designer Blouse has been confirmed. A tailor will be assigned shortly." },
  { id:2, icon:"✂️", title:"Tailor Assigned",          time:"15 min ago", order:"ORD-2024-001", unread:true,  color:"#EDE9FE", msg:"Anjali tailors (⭐ 4.9) has been assigned to your order ORD-2024-001. She specialises in designer blouses." },
  { id:3, icon:"🚴", title:"Pickup Scheduled",         time:"1 hr ago",   order:"ORD-2024-001", unread:true,  color:"#FEF3C7", msg:"Porter Ramesh will pick up your fabric tomorrow between 10:00 AM – 12:00 PM. Keep your fabric ready!" },
  { id:4, icon:"📦", title:"Fabric Collected ✓",       time:"3 hr ago",   order:"ORD-2024-001", unread:false, color:"#F3F4F6", msg:"Ramesh has collected your fabric for ORD-2024-001. Your tailor will begin stitching soon." },
  { id:5, icon:"🧵", title:"Stitching Started",        time:"Yesterday",  order:"ORD-2024-001", unread:false, color:"#F3F4F6", msg:"Great news! Anjali Tailors has started stitching your Designer Blouse. Estimated completion: 2 days." },
  { id:6, icon:"⭐", title:"Quality Check Passed ⭐",  time:"Yesterday",  order:"ORD-2024-003", unread:false, color:"#F3F4F6", msg:"Your order ORD-2024-003 passed quality inspection. Delivery will be scheduled within 24 hours." },
  { id:7, icon:"🚚", title:"Out For Delivery",         time:"2 days ago", order:"ORD-2024-003", unread:false, color:"#F3F4F6", msg:"Your Bridal Embroidered Blouse is on the way! Porter Suresh is heading to your address. ETA: 30 min." },
  { id:8, icon:"🎁", title:"Delivered! 🎉",            time:"2 days ago", order:"ORD-2024-003", unread:false, color:"#F3F4F6", msg:"Your order ORD-2024-003 has been delivered successfully. We hope you love it!" },
  { id:9, icon:"💬", title:"How was your experience?", time:"2 days ago", order:"ORD-2024-003", unread:false, color:"#F3F4F6", msg:"Rate your order ORD-2024-003 and help Radha Couture grow. Takes just 10 seconds!" },
];

const TABS = ["All","Orders","Delivery","Promos"];

export default function NotificationsPage() {
  const [tab, setTab]    = useState("All");
  const [notifs, setNotifs] = useState(NOTIFS);
  const navigate = useNavigate();
  const unread   = notifs.filter((n) => n.unread).length;

  return (
    <Layout>
      <div className="p-4 sm:p-6 max-w-[700px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="text-[#6B7280] hover:text-[#7C5CFC]"><HiArrowLeft size={20} /></button>
            <div>
              <h1 className="text-[18px] sm:text-[20px] font-bold text-[#1A1A1A]">Notifications</h1>
              <p className="text-[11.5px] text-[#9CA3AF]">{unread} unread</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-[#9CA3AF] hover:text-[#7C5CFC] transition">⚙</button>
            <button onClick={() => setNotifs((n) => n.map((x) => ({ ...x, unread: false })))}
              className="text-[12px] font-semibold text-[#7C5CFC] whitespace-nowrap">
              ✓ Mark all read
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="px-4 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition"
              style={tab === t ? { background: "linear-gradient(135deg,#7C5CFC,#A855F7)", color: "#fff" } : { background: "#fff", color: "#6B7280", border: "1px solid #E4E4E7" }}>
              {t}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-2">
          {notifs.map((n) => (
            <div key={n.id} onClick={() => setNotifs((prev) => prev.map((x) => x.id === n.id ? { ...x, unread: false } : x))}
              className="flex gap-3 p-3.5 sm:p-4 rounded-2xl cursor-pointer transition hover:shadow-sm relative"
              style={{ background: n.unread ? "#fff" : "#FAFAFA", border: `1px solid ${n.unread ? "#E4E4E7" : "#F0E8F8"}` }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-[18px] shrink-0" style={{ background: n.color }}>{n.icon}</div>
              <div className="flex-1 min-w-0">
                <p className={`text-[13px] leading-tight mb-0.5 ${n.unread ? "font-bold text-[#1A1A1A]" : "font-semibold text-[#374151]"}`}>{n.title}</p>
                <p className="text-[11.5px] text-[#6B7280] leading-snug line-clamp-2">{n.msg}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10.5px] text-[#9CA3AF]">⏱ {n.time}</span>
                  <span className="text-[10px] font-semibold text-[#7C5CFC] bg-[#EDE9FE] px-2 py-0.5 rounded-full">{n.order}</span>
                </div>
              </div>
              {n.unread && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5" />}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}