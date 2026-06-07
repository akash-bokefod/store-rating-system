import { useEffect, useState } from "react";
import { api } from "../services/api";
import Header from "../components/Header";

function OwnerDashboard() {
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);

const fetchDashboard = async () => {
  try {
      const res = await api.get("/owner/dashboard");


      setData(res.data.data);
  } catch (error) {
      console.log(error);
  } finally {
      setLoading(false);
  }

};

useEffect(() => {
  fetchDashboard();
}, []);

if (loading) {
  return ( <div className="p-10 text-center">
  Loading... </div>
);
}

return ( <div className="min-h-screen bg-gray-100">


  <Header />

  <div className="max-w-7xl mx-auto p-6">

    <h1 className="text-3xl font-bold mb-6">
      Store Owner Dashboard
    </h1>

    {/* STORE INFO */}

    <div className="grid md:grid-cols-3 gap-5 mb-6">

      <div className="bg-white rounded-xl shadow p-5">
        <h3 className="text-gray-500 text-sm">
          Store Name
        </h3>

        <p className="text-xl font-semibold mt-2">
          {data?.store?.name}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <h3 className="text-gray-500 text-sm">
          Store Address
        </h3>

        <p className="text-sm mt-2">
          {data?.store?.address}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <h3 className="text-gray-500 text-sm">
          Average Rating
        </h3>

        <p className="text-3xl font-bold text-yellow-500 mt-2">
          ⭐ {data?.averageRating}
        </p>
      </div>

    </div>

    {/* USERS TABLE */}

    <div className="bg-white rounded-xl shadow overflow-hidden">

      <div className="p-4 border-b">
        <h2 className="text-xl font-semibold">
          Users Who Rated Your Store
        </h2>
      </div>

      <table className="w-full">

        <thead className="bg-gray-200">

          <tr>

            <th className="p-3 text-left">
              No.
            </th>

            <th className="p-3 text-left">
              Name
            </th>

            <th className="p-3 text-left">
              Email
            </th>

            <th className="p-3 text-left">
              Rating
            </th>

          </tr>

        </thead>

        <tbody>

          {data?.ratedUsers?.length > 0 ? (

            data.ratedUsers.map(
              (user, index) => (

                <tr
                  key={user.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-3">
                    {index + 1}
                  </td>

                  <td className="p-3">
                    {user.name}
                  </td>

                  <td className="p-3">
                    {user.email}
                  </td>

                  <td className="p-3 font-medium">
                    ⭐ {user.rating}
                  </td>

                </tr>

              )
            )

          ) : (

            <tr>

              <td
                colSpan="4"
                className="text-center p-6"
              >
                No Ratings Yet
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

export default OwnerDashboard;
