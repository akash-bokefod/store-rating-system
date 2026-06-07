import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import Header from "../components/Header";
import AdminMiniNav from "../components/AdminMiniNav";

function AdminStoreDetails() {
  const { id } = useParams();

  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await api.get(`/admin/store/${id}`);

      setStore(res.data.data);
        setRatings(res.data.data.ratings || []);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />
      <AdminMiniNav />

      <div className="max-w-5xl mx-auto p-6">

        {/* STORE INFO */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">

          <h2 className="text-2xl font-bold">
            {store.name}
          </h2>

          <p className="text-gray-600 mt-1">
            {store.address}
          </p>

          <p className="mt-3 font-semibold text-lg">
            ⭐ Average Rating: {store.averageRating || "0"}
          </p>

        </div>

        {/* RATINGS TABLE */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h3 className="text-xl font-bold mb-4">
            Users Ratings
          </h3>

          <table className="w-full">

            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Rating</th>
              </tr>
            </thead>

            <tbody>

              {ratings.length > 0 ? (
                ratings.map((r, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">

                    <td className="p-3">{r.name}</td>
                    <td className="p-3">{r.email}</td>

                    <td className="p-3 font-bold text-yellow-600">
                      ⭐ {r.rating}
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center p-6">
                    No ratings yet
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

export default AdminStoreDetails;