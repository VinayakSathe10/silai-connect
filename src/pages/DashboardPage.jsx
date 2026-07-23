import { useState } from "react";
import Sidebar from "../components/common/Sidebar";
import MobileHeader from "../components/common/MobileHeader";
import DashboardContent from "../components/dashboard/DashboardContent";
import MobileBottomNav from "../components/common/MobileBottomNav";

export default function DashboardPage() {
  const [active, setActive] = useState("/dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="flex min-h-screen"
      style={{ background: "#FAF6FB", fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      <Sidebar
        active={active}
        setActive={setActive}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-h-screen lg:ml-[220px]">
        <MobileHeader setSidebarOpen={setSidebarOpen} />
        <DashboardContent />
        <MobileBottomNav active={active} setActive={setActive} />
      </div>
    </div>
  );
}