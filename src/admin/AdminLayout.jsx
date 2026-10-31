import { useState, useEffect } from "react";
import { data, Outlet, useNavigate } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [domain, setDomain] = useState("");
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    fetch("/domain.json")
      .then((response) => response.json())
      .then((data) => setDomain(data.domain_url))
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!domain) return;
    fetch(`${domain}/VOIDMerch/is_admin.php`,{credentials: "include"})
      .then(response => response.json())
      .then(data => {
        if (!data.success) {
          navigate("/");
          return;
        }
      })
      .catch(error => {
        console.error(error);
        navigate("/");
        return;
      })
      .finally(() => setLoading(false));
  },[domain]);

  if (loading) {
    return;
  }

  return (
    <div className="admin-layout">
      <header className="admin-header fixed-top d-flex justify-content-between align-items-center px-3 border-bottom border-secondary">
        <div className="d-flex align-items-center gap-3">
          {/* Only visible below the lg breakpoint */}
          <button
            type="button"
            className="btn btn-outline-light d-lg-none d-flex align-items-center"
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <i className={`bi ${sidebarOpen ? "bi-x-lg" : "bi-list"} fs-5`} />
          </button>
          <h5 className="mb-0">VOID® Admin</h5>
        </div>

        <div className="d-flex align-items-center gap-3">
          <span>Administrator</span>
        </div>
      </header>

      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="admin-main void-white-bg">
        <main className="admin-content p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;