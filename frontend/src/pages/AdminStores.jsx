import { useEffect, useState } from "react";
import { api } from "../services/api";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import AdminMiniNav from "../components/AdminMiniNav";

function AdminStores() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  const navigate = useNavigate();

  const fetchStores = async () => {
    try {
      const res = await api.get(
        `/admin/stores?name=${name}&email=${email}&address=${address}`
      );

      setStores(res.data.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleSearch = () => {
    setLoading(true);
    fetchStores();
  };

  // SORT LOGIC
  const sortedStores = [...stores].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (sortField === "averageRating") {
      aVal = Number(aVal) || 0;
      bVal = Number(bVal) || 0;
    } else {
      aVal = aVal?.toString().toLowerCase();
      bVal = bVal?.toString().toLowerCase();
    }

    if (sortOrder === "asc") return aVal > bVal ? 1 : -1;
    return aVal < bVal ? 1 : -1;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <AdminMiniNav />

      <div className="max-w-7xl mx-auto p-6">

        <h2 className="text-3xl font-bold mb-6">
          All Stores
        </h2>

        {/* FILTERS */}
        <div className="bg-white p-4 rounded-xl shadow mb-6">
          <div className="grid md:grid-cols-4 gap-4">

            <input
              placeholder="Search Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-lg px-3 py-2"
            />

            <input
              placeholder="Search Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-lg px-3 py-2"
            />

            <input
              placeholder="Search Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border rounded-lg px-3 py-2"
            />

            <button
              onClick={handleSearch}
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
                <th className="p-3">#</th>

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

                <th
                  className="p-3 cursor-pointer"
                  onClick={() => handleSort("address")}
                >
                  Address 🔃
                </th>

                <th
                  className="p-3 cursor-pointer"
                  onClick={() => handleSort("averageRating")}
                >
                  Rating 🔃
                </th>
              </tr>
            </thead>

            <tbody>
              {sortedStores.length > 0 ? (
                sortedStores.map((store, index) => (
                  <tr
                    key={store.id}
                    className="border-t hover:bg-gray-50 cursor-pointer"
                    onClick={() =>
                      navigate(`/admin/stores/${store.id}`)
                    }
                  >
                    <td className="p-3">{index + 1}</td>
                    <td className="p-3">{store.name}</td>
                    <td className="p-3">{store.email}</td>
                    <td className="p-3">{store.address}</td>

                    <td className="p-3">
                      <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-md text-sm font-semibold">
                        ⭐ {store.averageRating || "0"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-6">
                    No Stores Found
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

export default AdminStores;