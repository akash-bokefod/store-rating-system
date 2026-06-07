import { useEffect, useState } from "react";
import { api } from "../services/api";
import Header from "../components/Header";
import AdminMiniNav from "../components/AdminMiniNav";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState("");

  // SORTING STATES
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  const fetchUsers = async () => {
    try {
      const res = await api.get(
        `/admin/users?name=${name}&email=${email}&address=${address}&role=${role}`
      );

      setUsers(res.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // SORT LOGIC
  const sortedUsers = [...users].sort((a, b) => {
    const aVal = a[sortField]?.toString().toLowerCase();
    const bVal = b[sortField]?.toString().toLowerCase();

    if (sortOrder === "asc") {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <AdminMiniNav />

      <div className="max-w-7xl mx-auto p-6">

        <h2 className="text-3xl font-bold mb-6">
          All Users
        </h2>

        {/* FILTERS */}
        <div className="bg-white p-4 rounded-xl shadow mb-6">
          <div className="grid md:grid-cols-5 gap-4">

            <input
              type="text"
              placeholder="Search Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-lg px-3 py-2"
            />

            <input
              type="text"
              placeholder="Search Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-lg px-3 py-2"
            />

            <input
              type="text"
              placeholder="Search Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border rounded-lg px-3 py-2"
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="store_owner">Store Owner</option>
            </select>

            <button
              onClick={fetchUsers}
              className="bg-blue-600 text-white rounded-lg px-4 py-2"
            >
              Search
            </button>

          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">

            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Sr.</th>

                <th
                  className="p-3 cursor-pointer"
                  onClick={() => handleSort("name")}
                >
                  Name 🔃
                </th>

                <th
                  className="p-3 cursor-pointer"
                  onClick={() => handleSort("email")}
                >
                  Email 🔃
                </th>

                <th className="p-3">Address</th>

                <th
                  className="p-3 cursor-pointer"
                  onClick={() => handleSort("role")}
                >
                  Role 🔃
                </th>
              </tr>
            </thead>

            <tbody>
              {sortedUsers.length > 0 ? (
                sortedUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="p-3">{index + 1}</td>
                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">{user.address}</td>
                    <td className="p-3">{user.role}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-6">
                    No Users Found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

export default AdminUsers;