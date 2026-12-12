import { NavLink } from "react-router-dom";

function Sidebar({ menuOpen, setMenuOpen }) {
  const pages = [
    { name: "Dashboard", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Add Product", path: "/add-product" },
    { name: "Orders", path: "/orders" },
    { name: "Customers", path: "/customers" },
  ];

  return (
    <aside className={`${menuOpen ? "block" : "hidden"} md:block bg-white w-56 min-h-screen p-4`}>
      <h2 className="font-bold text-lg mb-4">Menu</h2>

      {pages.map((page) => (
        <NavLink
          key={page.name}
          to={page.path}
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) =>
            `block p-3 rounded-lg mb-2 ${
              isActive ? "bg-green-600 text-white" : "hover:bg-gray-100"
            }`
          }
        >
          {page.name}
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;