import React, { useEffect, useState, useContext } from "react";
import { api } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Header from "../components/Header";

function UserStores() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const { logout, user } = useContext(AuthContext);

  const fetchStores = async (searchValue = "") => {
    try {
      const res = await api.get(
        `/store?search=${searchValue}`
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
    fetchStores(search);
  };

  const handleRating = async (storeId, rating) => {
    try {
      await api.post("/rating", {
        store_id: storeId,
        rating,
      });

      fetchStores(search);
    } catch (error) {
      console.log(error);
      alert("Rating failed");
    }
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}
      {/* <div className="bg-white shadow">

        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <div>
            <h1 className="text-2xl font-bold text-blue-600">
              Store Rating App
            </h1>

            <p className="text-sm text-gray-500">
              Welcome {user?.name}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>

      </div> */}
      <Header />

      {/* BODY */}
      <div className="max-w-6xl mx-auto p-6">

        {/* SEARCH */}
        <div className="bg-white rounded-xl shadow p-4 mb-6 flex gap-3">

          <input
            type="text"
            placeholder="Search by store name or address"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border rounded-lg px-4 py-2 outline-none"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg"
          >
            Search
          </button>

        </div>

        {/* EMPTY STATE */}
        {stores.length === 0 && (
          <div className="bg-white rounded-xl shadow p-8 text-center">
            No Stores Found
          </div>
        )}

        {/* STORE LIST */}
        <div className="grid md:grid-cols-2 gap-6">

          {stores.map((store) => (

            <div
              key={store.id}
              className="bg-white rounded-xl shadow p-5"
            >

              <h2 className="text-xl font-bold">
                {store.name}
              </h2>

              <p className="text-gray-600 mt-2">
                {store.address}
              </p>

              <div className="mt-4 space-y-2">

                <p>
                  <span className="font-semibold">
                    Overall Rating:
                  </span>{" "}
                  {store.overallRating || 0} ⭐
                </p>

                <p>
                  <span className="font-semibold">
                    Your Rating:
                  </span>{" "}
                  {store.userSubmittedRating || "Not Rated"}
                </p>

              </div>

              <div className="mt-5">

                <p className="font-medium mb-2">
                  Rate Store
                </p>

                <div className="flex gap-2">

                  {[1, 2, 3, 4, 5].map((rate) => (

                    <button
                      key={rate}
                      onClick={() =>
                        handleRating(store.id, rate)
                      }
                      className={`w-10 h-10 rounded-lg font-medium transition
                        ${
                          Number(store.userSubmittedRating) === rate
                            ? "bg-green-600 text-white"
                            : "bg-yellow-400 hover:bg-yellow-500"
                        }
                      `}
                    >
                      {rate}
                    </button>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default UserStores;