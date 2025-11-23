import { NavLink } from "react-router-dom";
import { sideBarItems } from "../constants";
import { NavFooter } from "./index";

const NavItems = () => {
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    imageUrl: "https://tse3.mm.bing.net/th/id/OIP.qj3dwzkBzt1QvtGzhnqoPwHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3",
  };

  return (
    <aside className="flex flex-col h-full bg-white p-4">
      <div className="flex flex-col gap-4">
        <NavLink to="/" className="nav-logo font-bold text-lg">
          Opsilo Admin
        </NavLink>

        <nav className="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-150px)]">
          {sideBarItems.map((item) => (
            <NavLink
              to={item.path}
              key={item.id}
              className={({ isActive }) =>
                `nav-link flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-gray-600 hover:text-blue-500 hover:bg-gray-100"
                }`
              }
            >
              <span className="icon text-lg">{item.icon}</span>
              <span className="label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto">
        <NavFooter user={user} />
      </div>
    </aside>
  );
};

export default NavItems;