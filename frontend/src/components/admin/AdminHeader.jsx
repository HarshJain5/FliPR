import React from "react";
import { Link } from "react-router-dom";

const AdminHeader = () => {
  return (
    <header className="bg-primary text-white py-3">
      <div className="container d-flex justify-content-between align-items-center">

        {/* LEFT SIDE TITLE */}
        <h4 className="m-0">ADMIN PANEL</h4>

        {/* RIGHT SIDE NAVIGATION */}
        <nav className="d-flex gap-3">
          <Link to="/ad" className="btn btn-light btn-sm">Dashboard</Link>
          <Link to="/ad/project" className="btn btn-light btn-sm">Project</Link>
          <Link to="/ad/client" className="btn btn-light btn-sm">Client</Link>
          <Link to="/ad/contact" className="btn btn-light btn-sm">Contact Form</Link>
          <Link to="/ad/subscribe" className="btn btn-light btn-sm">Newsletter</Link>
        </nav>

      </div>
    </header>
  );
};

export default AdminHeader;
