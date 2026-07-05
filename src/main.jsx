// v3
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import "bootstrap/dist/css/bootstrap.min.css";

// ── IMPORT ALL 4 PROVIDERS ──
import UsersProvider from "./Components/Admin/UsersContext";
import PropertiesProvider from "./Components/Admin/PropertiesContext";
import AnnouncementsProvider from "./Components/Admin/AnnouncementsContext";
import ComplaintsProvider from "./Components/Admin/ComplaintsContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UsersProvider>
      <PropertiesProvider>
        <AnnouncementsProvider>
          <ComplaintsProvider>
            <RouterProvider router={router} />
          </ComplaintsProvider>
        </AnnouncementsProvider>
      </PropertiesProvider>
    </UsersProvider>
  </React.StrictMode>
);