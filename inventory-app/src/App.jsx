import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import Products from "./pages/Products";
import Category from "./pages/Category";
import Suppliers from "./pages/Suppliers";
import Customers from "./pages/Customers";
import Purchase from "./pages/Purchase";
import PurchaseDetails from "./pages/PurchaseDetails";
import Sales from "./pages/Sales";
import SalesDetails from "./pages/SalesDetails";
import PriceList from "./pages/PriceList";
import Roles from "./pages/Roles";
import RoleClaims from "./pages/RoleClaims";

const protect = (Component) => (
  <ProtectedRoute>
    <Component />
  </ProtectedRoute>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={protect(Dashboard)} />
        <Route path="/products" element={protect(Products)} />
        <Route path="/category" element={protect(Category)} />
        <Route path="/suppliers" element={protect(Suppliers)} />
        <Route path="/customers" element={protect(Customers)} />
        <Route path="/purchase" element={protect(Purchase)} />
        <Route path="/purchase-details" element={protect(PurchaseDetails)} />
        <Route path="/sales" element={protect(Sales)} />
        <Route path="/sales-details" element={protect(SalesDetails)} />
        <Route path="/price-list" element={protect(PriceList)} />
        <Route path="/roles" element={protect(Roles)} />
        <Route path="/role-claims" element={protect(RoleClaims)} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}