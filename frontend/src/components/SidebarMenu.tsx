import { PiHouseFill, PiHouse, PiPlusSquareFill, PiPlusSquare } from "react-icons/pi";
import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../state/user/useAuthStore";
import placeholder from "../assets/placeholder.svg";

function SidebarMenu() {
  const { pathname } = useLocation();
  const user = useAuthStore((state) => state.user);

  const centerItems = [
    { 
      activeIcon: <PiHouseFill />, 
      inactiveIcon: <PiHouse />, 
      to: "/" 
    },
    { 
      activeIcon: <PiPlusSquareFill />, 
      inactiveIcon: <PiPlusSquare />, 
      to: "/create" 
    },
  ];

  const profilePath = user ? `/profile/${user.id}` : "#";
  const isProfileActive = pathname === profilePath;

  return (
    <div className="w-full grid grid-cols-3 items-center px-6 py-3 bg-base-100 border-b border-base-300">
      {/* Left section - Empty */}
      <div />

      {/* Center section */}
      <div className="flex justify-center">
        <ul className="flex flex-row gap-6 text-3xl items-center">
          {centerItems.map(({ activeIcon, inactiveIcon, to }, idx) => {
            const isActive = pathname === to;
            return (
              <li
                key={idx}
                className={`p-2 rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-primary bg-base-200"
                    : "text-base-content/60 hover:bg-base-200 hover:text-primary"
                }`}
              >
                <Link to={to}>{isActive ? activeIcon : inactiveIcon}</Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right section */}
      <div className="flex justify-end">
        <div 
          className={`p-1 rounded-full transition-all duration-200 border-2 ${
            isProfileActive ? "border-primary" : "border-transparent hover:border-base-300"
          }`}
        >
          <Link to={profilePath}>
            <div className="w-10 h-10 rounded-full overflow-hidden bg-base-300">
              <img
                src={user?.avatarUrl || placeholder}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SidebarMenu;
