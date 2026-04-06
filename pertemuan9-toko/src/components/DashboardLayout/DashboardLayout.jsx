import React, { useState } from "react";
import "./DashboardLayout.css";
import Sidebar from "../Sidebar/Sidebar";
import MyNavbar from "../MyNavbar/MyNavbar";
import { Outlet } from "react-router-dom";

function DashboardLayout() {
  const [search, setSearch] = useState("");
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <MyNavbar search={search} setSearch={setSearch} />
        <main className="dashboard-content">
          <Outlet context={{ search }} />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
