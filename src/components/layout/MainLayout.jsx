import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useScrollToTop } from "../../hooks";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout() {
  useScrollToTop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="layout">
      {mobileMenuOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <Sidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
      <div className="main-area">
        <Navbar onMenuToggle={() => setMobileMenuOpen((open) => !open)} />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
