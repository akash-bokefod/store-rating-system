import React, { useEffect, useState, useContext } from "react";
import { api } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import AdminMiniNav from "../components/AdminMiniNav";

function AdminDashboard() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalRatings: 0,
    });

    const [loading, setLoading] = useState(true);

    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const res = await api.get("/admin/dashboard");
            setStats(res.data.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await logout();
        window.location.href = "/";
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

            <div className="max-w-6xl mx-auto p-6">

                {/* HEADER ACTION BAR */}
                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-3xl font-bold">
                        Admin Dashboard
                    </h2>

                </div>

                {/* STATS CARDS */}
                <div className="grid md:grid-cols-3 gap-6">

                    <div
                        className="bg-white rounded-xl shadow p-6 cursor-pointer hover:shadow-lg"
                        onClick={() => navigate("/admin/users")}
                    >
                        <p className="text-gray-500">Total Users</p>
                        <h3 className="text-4xl font-bold mt-2">
                            {stats.totalUsers}
                        </h3>
                    </div>

                    <div
                        className="bg-white rounded-xl shadow p-6 cursor-pointer hover:shadow-lg"
                        onClick={() => navigate("/admin/stores")}
                    >
                        <p className="text-gray-500">Total Stores</p>
                        <h3 className="text-4xl font-bold mt-2">
                            {stats.totalStores}
                        </h3>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6">
                        <p className="text-gray-500">Total Ratings</p>
                        <h3 className="text-4xl font-bold mt-2">
                            {stats.totalRatings}
                        </h3>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;