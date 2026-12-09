import { Outlet } from "react-router";

export default function Root() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1120] via-[#1a2332] to-[#0d1b2a] text-[#F5F5F0]" dir="rtl">
      <Outlet />
    </div>
  );
}
