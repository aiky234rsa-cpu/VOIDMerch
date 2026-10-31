import { useEffect } from "react";
import { NavLink } from "react-router-dom";

// const sections = [
//   {
//     title: "Overview",
//     links: [{ to: "/admin", label: "Dashboard", end: true }],
//   },
//   {
//     title: "Store",
//     links: [
//       { to: "/admin/products", label: "Products" },
//       { to: "/admin/orders", label: "Orders" },
//       { to: "/admin/customers", label: "Customers" },
//     ],
//   },
//   {
//     title: "Account",
//     links: [{ to: "/admin/settings", label: "Settings" }],
//   },
// ];

function AdminSidebar({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <aside
      className={`admin-sidebar d-flex flex-column text-white ${isOpen ? "is-open" : ""}`}
      aria-label="Admin navigation"
    >
      <div className="d-flex d-lg-none justify-content-between align-items-center p-3 border-bottom border-secondary">
        <h6 className="mb-0">Menu</h6>
        <button
          type="button"
          className="btn-close btn-close-white"
          aria-label="Close menu"
          onClick={onClose}
        />
      </div>

      <nav className="flex-grow-1 overflow-auto p-3">
        {/* {sections.map((section) => (
          <div key={section.title} className="mb-4">
            <h6 className="admin-sidebar-title text-secondary mb-2 px-2">
              {section.title}
            </h6>

            <ul className="list-unstyled mb-0">
              {section.links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={onClose}
                    className="admin-sidebar-link d-block rounded px-2 py-2 text-decoration-none"
                  >
                    <h6 className="mb-0">{link.label}</h6>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))} */}
        <h6 className="admin-sidebar-title void-grey mb-2 px-2">WORKSPACE</h6>
        <ul className="list-unstyled mb-0">
          <li>
            <NavLink to="/admin" onClick={onClose} end={true} className={({ isActive }) => `admin-sidebar-link ${isActive ? "active" : ""} d-block rounded px-2 py-2 text-decoration-none`}>
              <h5 className="mb-0"><i className="bi bi-house"></i> Home</h5>
            </NavLink>
            <NavLink to="/admin/faq" onClick={onClose} className={({ isActive }) => `admin-sidebar-link ${isActive ? "active" : ""} d-block rounded px-2 py-2 text-decoration-none`}>
              <h5 className="mb-0"><i className="bi bi-question-circle"></i> FAQ Settings</h5>
            </NavLink>
            <NavLink to="/admin/products" onClick={onClose} className={({ isActive }) => `admin-sidebar-link ${isActive ? "active" : ""} d-block rounded px-2 py-2 text-decoration-none`}>
              <h5 className="mb-0"><i className="bi bi-boxes"></i> Products</h5>
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default AdminSidebar;