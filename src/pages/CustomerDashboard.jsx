// import { useState } from "react";
// import Sidebar from "../../src/components/dashboard/Sidebar";
// import MobileHeader from "../../src/components/dashboard/MobileHeader";
//  import DashboardContent from "../../src/components/dashboard/DashboardContent";
//  import MobileBottomNav from "../../src/components/dashboard/MobileBottomNav";

// export default function CustomerDashboard() {
//   const [active, setActive] = useState("/dashboard");
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div
//       className="flex min-h-screen"
//       style={{ background: "#FAF6FB", fontFamily: "'Poppins', sans-serif" }}
//     >
//       <Sidebar
//         active={active}
//         setActive={setActive}
//         open={sidebarOpen}
//         setOpen={setSidebarOpen}
//       />

//       {/* Main */}
//       <div className="flex-1 flex flex-col min-h-screen lg:ml-[146px]">
//         <MobileHeader setSidebarOpen={setSidebarOpen} />
//         <DashboardContent />
//         <MobileBottomNav active={active} setActive={setActive} />
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import Sidebar from "../../src/components/dashboard/Sidebar";
// import MobileHeader from "../../src/components/dashboard/MobileHeader";
// import DashboardContent from "../../src/components/dashboard/DashboardContent";
// import MobileBottomNav from "../../src/components/dashboard/MobileBottomNav";

// export default function CustomerDashboard() {
//   const [active, setActive] = useState("/dashboard");
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div
//       className="flex min-h-screen"
//       style={{ background: "#FAF6FB", fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
//     >
//       <Sidebar
//         active={active}
//         setActive={setActive}
//         open={sidebarOpen}
//         setOpen={setSidebarOpen}
//       />

//       <div className="flex-1 flex flex-col min-h-screen lg:ml-[340px]">
//         <MobileHeader setSidebarOpen={setSidebarOpen} />
//         <DashboardContent />
//         <MobileBottomNav active={active} setActive={setActive} />
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import Sidebar from "../components/common/Sidebar";
import MobileHeader from "../components/common/MobileHeader";
import DashboardContent from "../components/dashboard/DashboardContent";
import MobileBottomNav from "../components/common/MobileBottomNav";

export default function CustomerDashboard() {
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