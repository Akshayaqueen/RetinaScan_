import { Search } from "lucide-react";
import NotificationBell from "../ui/NotificationBell";
import ProfileDropdown from "../ui/ProfileDropdown";

export default function Navbar({ title }) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="flex items-center justify-between px-6 h-16">
        <h1 className="text-xl font-bold text-gray-900">{title}</h1>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-gray-50 rounded-xl px-3 py-2 border border-gray-200">
            <Search size={16} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search patients..."
              className="bg-transparent border-none outline-none text-sm w-48 text-gray-700 placeholder-gray-400"
            />
            <span className="text-[10px] text-gray-400 ml-2 px-1.5 py-0.5 bg-gray-200 rounded">Ctrl+K</span>
          </div>
          <NotificationBell />
          <ProfileDropdown />
        </div>
      </div>
    </header>
  );
}
