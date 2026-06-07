import { NavLink } from "react-router-dom";

function AdminMiniNav() {
  const baseStyle =
    "px-3 py-2 rounded-md font-medium transition";

  const activeStyle =
    "bg-blue-600 text-white";
  const normalStyle =
    "text-gray-700 hover:bg-gray-100";

  return (
    <div className="bg-white shadow px-6 py-3 flex justify-between items-center">

      {/* LEFT NAV LINKS */}
      <div className="flex gap-4">

        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `${baseStyle} ${isActive ? activeStyle : normalStyle}`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `${baseStyle} ${isActive ? activeStyle : normalStyle}`
          }
        >
          Users
        </NavLink>

        <NavLink
          to="/admin/stores"
          className={({ isActive }) =>
            `${baseStyle} ${isActive ? activeStyle : normalStyle}`
          }
        >
          Stores
        </NavLink>

      </div>

      {/* RIGHT ACTION BUTTONS */}
      <div className="flex gap-3">

        <NavLink
          to="/admin/add-user"
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
        >
          + Add User
        </NavLink>

        <NavLink
          to="/admin/add-store"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          + Add Store
        </NavLink>

      </div>

    </div>
  );
}

export default AdminMiniNav;