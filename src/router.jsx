import { createHashRouter } from "react-router-dom";

// ================= ADMIN =================
import Layout from "./Layout";
import Dashboard from "./Components/Admin/Dashboard";
import Requests from "./Components/Admin/Request";
import Users from "./Components/Admin/Users";
import PropertyManagement from "./Components/Admin/PropertyManagement";
import RentalAgreements from "./Components/Admin/RentalAgreements";
import Complaints from "./Components/Admin/Complaints";
import Announcements from "./Components/Admin/Announcements";

// ================= USER =================
import UserLayout from "./Components/Userinterface/Userlayout";
import HeroSection from "./Components/Userinterface/HeroSection";
import Login from "./Components/Userinterface/Login";
import Register from "./Components/Userinterface/Register";
import About from "./Components/Userinterface/About";
import Contact from "./Components/Userinterface/Contact";
import Properties from "./Components/Userinterface/Properties";
import Profile from "./Components/Userinterface/Profile";
import LandlordProperties from "./Components/Userinterface/LandlordProperties";

const router = createHashRouter([

  // ================= ADMIN ROUTES =================
  {
    path: "/admin",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "requests", element: <Requests /> },
      { path: "users", element: <Users /> },
      { path: "properties", element: <PropertyManagement /> },
      { path: "agreements", element: <RentalAgreements /> },
      { path: "complaints", element: <Complaints /> },
      { path: "announcements", element: <Announcements /> },
    ],
  },

  // ================= USER ROUTES =================
  {
    path: "/",
    element: <UserLayout />,
    children: [
      { index: true, element: <HeroSection /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "properties", element: <Properties /> },
      { path: "profile", element: <Profile /> },
      { path: "my-properties", element: <LandlordProperties /> },
    ],
  }

]);

export default router;