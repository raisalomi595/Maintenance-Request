import React from "react";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">🏠 Second Home</h2>

      <div className="menu">
        <button className="menu-item">🏠 Room Application</button>
        <button className="menu-item active">🛠 Maintenance Request</button>
        <button className="menu-item">💳 Payment</button>
        <button className="menu-item">📍 Location</button>
      </div>

      <div className="chat-btn">💬</div>
    </div>
  );
}
