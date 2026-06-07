import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// Pages
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import UserStores from "../pages/UserStores";
import AdminDashboard from "../pages/AdminDashboard";
import AdminUsers from "../pages/AdminUsers";
import AdminStores from "../pages/AdminStores";
import OwnerDashboard from "../pages/OwnerDashboard";
import ChangePassword from "../pages/ChangePassword";
import AdminAddUser from "../pages/AdminAddUser";
import AdminAddStore from "../pages/AdminAddStore";
import AdminStoreDetails from "../pages/AdminStoreDetails";

function AppRoutes() {
  const { user, loading } = useContext(AuthContext);

if (loading) {
  return <h2>Loading...</h2>;
}

  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* USER ROUTES  */}
      <Route
        path="/stores"
        element={
          user?.role === "user"
            ? <UserStores />
            : <Navigate to="/" />
        }
      />

      {/* ADMIN ROUTES */}
      <Route
        path="/admin/dashboard"
        element={
          user?.role === "admin"
            ? <AdminDashboard />
            : <Navigate to="/" />
        }
      />

      <Route
        path="/admin/users"
        element={
          user?.role === "admin"
            ? <AdminUsers />
            : <Navigate to="/" />
        }
      />

      <Route
        path="/admin/stores"
        element={
          user?.role === "admin"
            ? <AdminStores />
            : <Navigate to="/" />
        }
      />
      <Route
        path="/admin/stores/:id"
        element={
          user?.role === "admin"
            ? <AdminStoreDetails />
            : <Navigate to="/" />
        }
      />

      {/*  STORE OWNER ROUTES */}
      <Route
        path="/owner/dashboard"
        element={
          user?.role === "store_owner"
            ? <OwnerDashboard />
            : <Navigate to="/" />
        }
      />
      <Route path="/change-password" element={<ChangePassword />} />
      {/* ADD USER */}
    <Route
      path="/admin/add-user"
      element={
        user?.role === "admin"
          ? <AdminAddUser />
          : <Navigate to="/" />
      }
    />

    {/* ADD STORE */}
    <Route
      path="/admin/add-store"
      element={
        user?.role === "admin"
          ? <AdminAddStore />
          : <Navigate to="/" />
      }
    />
      

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}

export default AppRoutes;