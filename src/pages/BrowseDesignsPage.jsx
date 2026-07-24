import { useState } from "react";
import Layout from "../components/Layout";
import { HiHeart, HiOutlineHeart, HiStar, HiChevronDown } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const DESIGNS = [
  { id:1, name:"Bridal Heavy Work Blouse",    tailor:"Radha Couture",     rating:5.0, reviews:89, price:"₹2,500", tag:"Bridal",  emoji:"👑", grad:"135deg,#FEF9C3,#FEF3C7" },
  { id:2, name:"Designer Back Pattern Blouse", tailor:"Lakshmi Tailors",   rating:5.0, reviews:67, price:"₹1,500", tag:"Bridal",  emoji:"🌸", grad:"135deg,#F3F0FF,#FCE7F3" },
  { id:3, name:"Backless Party Blouse",        tailor:"Anjali Tailors",    rating:4.9, reviews:56, price:"₹1,400", tag:"Formal",  emoji:"🌹", grad:"135deg,#FCE7F3,#FEE2E2" },
  { id:4, name:"Modern Puff Sleeve Pattern",   tailor:"Priya Fashions",    rating:4.7, reviews:102,price:"₹950",  tag:"Casual",  emoji:"🦋", grad:"135deg,#E0F2FE,#EDE9FE" },
  { id:5, name:"Elegant Boat Neck Blouse",     tailor:"Anjali Tailors",    rating:5.0, reviews:34, price:"₹950",  tag:"Formal",  emoji:"⭐", grad:"135deg,#FEF9C3,#FEF3C7" },
  { id:6, name:"Party Wear Sequin Blouse",     tailor:"Divya Designs",     rating:4.8, reviews:28, price:"₹1,100",tag:"Formal",  emoji:"💎", grad:"135deg,#E0E7FF,#EDE9FE" },
  { id:7, name:"Traditional Embroidered",      tailor:"Meera Stitching",   rating:4.6, reviews:45, price:"₹1,200",tag:"Bridal",  emoji:"✨", grad:"135deg,#ECFDF5,#D1FAE5" },
  { id:8, name:"Office Wear Modern Design",    tailor:"Priya Fashions",    rating:4.7, reviews:19, price:"₹800",  tag:"Casual",  emoji:"👜", grad:"135deg,#FEF3C7,#FEF9C3" },
  { id:9, name:"Simple Round Neck Daily Wear", tailor:"Sameera Stitching", rating:4.8, reviews:38, price:"₹650",  tag:"Casual",  emoji:"🌼", grad:"135deg,#F0FDF4,#ECFDF5" },
];

const PRICE_RANGES = ["Under ₹500","₹500–₹1000","₹1000–₹1500","₹1500–₹2500","Above ₹2500"];
const SLEEVE_TYPES = ["Sleeveless","Short Sleeve","3/4 Sleeve","Full Sleeve","Puff Sleeve"];
const NECK_TYPES   = ["Round Neck","Boat Neck","Square Neck","V Neck","Halter Neck"];
const RATINGS      = ["5+ Stars","4+ Stars","3+ Stars"];

export default function BrowseDesignsPage() {
  const [wishlist, setWishlist] = useState([]);
  const [sort, setSort] = useState("Popular");
  const navigate = useNavigate();

  const toggle = (id) => setWishlist((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-[220px] xl:w-[240px] p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-[#F0E8F8] shrink-0">
          <p className="text-[14px] font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">🔽 Filters</p>

          {[["Price Range", PRICE_RANGES], ["Sleeve Type", SLEEVE_TYPES], ["Neck Design", NECK_TYPES]].map(([title, opts]) => (
            <div key={title} className="mb-4">
              <p className="text-[12px] font-bold text-[#374151] mb-2">{title}</p>
              <div className="space-y-1.5">
                {opts.map((o) => (
                  <label key={o} className="flex items-center gap-2 cursor-pointer text-[12px] text-[#6B7280]">
                    <input type="checkbox" className="accent-[#7C5CFC] w-3.5 h-3.5" /> {o}
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div className="mb-5">
            <p className="text-[12px] font-bold text-[#374151] mb-2">Minimum Rating</p>
            <div className="space-y-1.5">
              {RATINGS.map((r) => (
                <label key={r} className="flex items-center gap-2 cursor-pointer text-[12px] text-[#6B7280]">
                  <input type="radio" name="rating" className="accent-[#7C5CFC] w-3.5 h-3.5" /> {r}
                </label>
              ))}
            </div>
          </div>

          <button className="w-full py-2.5 rounded-full text-white text-[13px] font-semibold hover:opacity-90 transition"
            style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
            Apply Filters
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto">
          {/* AI Banner */}
          <div className="flex items-center justify-between px-4 py-3 rounded-2xl mb-4 bg-white border border-[#F0E8F8]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-[16px]" style={{ background: "#EDE9FE" }}>🤖</div>
              <div>
                <p className="text-[12px] font-bold text-[#7C5CFC]">Not sure what to pick?  sakshi sathe</p>
                <p className="text-[11.5px] text-[#6B7280]">Let our AI Design Assistant recommend the perfect style</p>
              </div>
            </div>
            <button onClick={() => navigate("/ai-designer")} className="text-[12px] font-semibold text-[#7C5CFC] whitespace-nowrap">Try AI →</button>
          </div>

          {/* Results bar */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-[13px] text-[#6B7280]"><span className="font-bold text-[#1A1A1A]">{DESIGNS.length}</span> designs found</p>
            <div className="relative">
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="appearance-none border border-[#E4E4E7] rounded-xl px-3 py-1.5 pr-7 text-[12.5px] outline-none bg-white text-[#374151] focus:border-[#7C5CFC]">
                {["Popular","Newest","Price: Low to High","Price: High to Low","Rating"].map((o) => <option key={o}>{o}</option>)}
              </select>
              <HiChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none" />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 mb-6">
            {DESIGNS.map((d) => (
              <div key={d.id} className="rounded-2xl overflow-hidden bg-white border border-[#F0E8F8] cursor-pointer hover:shadow-md transition">
                <div className="relative">
                  <div className="h-[140px] sm:h-[160px] flex items-center justify-center text-[44px]" style={{ background: `linear-gradient(${d.grad})` }}>
                    {d.emoji}
                  </div>
                  <button onClick={() => toggle(d.id)} className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-sm">
                    {wishlist.includes(d.id)
                      ? <HiHeart size={15} className="text-red-500" />
                      : <HiOutlineHeart size={15} className="text-[#9CA3AF]" />}
                  </button>
                </div>
                <div className="px-3 py-2.5">
                  <p className="text-[12.5px] font-semibold text-[#1A1A1A] leading-tight mb-1">{d.name}</p>
                  <p className="text-[10.5px] text-[#9CA3AF] mb-1.5">by {d.tailor}</p>
                  <div className="flex items-center gap-1 mb-2">
                    <HiStar size={11} className="text-yellow-400" />
                    <span className="text-[10.5px] font-semibold text-[#374151]">{d.rating}</span>
                    <span className="text-[10px] text-[#9CA3AF]">({d.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[#7C5CFC]">{d.price}</span>
                    <span className="text-[9.5px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#EDE9FE", color: "#7C5CFC" }}>{d.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pb-4">
            <button className="px-8 py-2.5 rounded-full border-2 border-[#7C5CFC] text-[#7C5CFC] text-[13.5px] font-semibold hover:bg-[#EDE9FE] transition">
              Load More Designs
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}