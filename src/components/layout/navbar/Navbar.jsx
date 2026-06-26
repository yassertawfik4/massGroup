import { useEffect, useState } from "react";
import masGroup from "../../../assets/masGroup.png";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const isAdmin =
    typeof window !== "undefined" &&
    sessionStorage.getItem("isAdmin") === "true";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/About" },
    { label: "Services", path: "/Services" },
    { label: "Projects", path: "/Projects" },
    { label: "Contact", path: "/Contact" },
  ];
  const toggleMobileMenu = () => setIsMobileMenuOpen((v) => !v);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const onHome = location.pathname.toLowerCase() === "/";
  const isAdminRoute = location.pathname.toLowerCase().startsWith("/admin");

  // ========= Public Navbar =========
  return (
    <div
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isAdminRoute ? "hidden" : ""
      }
      ${!onHome || scrolled ? "bg-white shadow-md" : "bg-white"}
      ${showNavbar ? "translate-y-0" : "-translate-y-full"}
    `}
    >
      <div className="container mx-auto px-3">
        <div className="flex justify-between items-center py-2 relative">
          {/* Logo */}
          <div>
            <img
              src={masGroup}
              className={`${!onHome || scrolled ? "w-32" : "lg:w-38 w-32"}`}
              alt="MAS Group"
            />
          </div>

          {/* Desktop menu */}
          <div className="hidden lg:block">
            <ul className="flex items-center gap-10 *:cursor-pointer">
              {navItems.map((item, index) => (
                <NavLink
                  to={item.path}
                  key={index}
                  className={({ isActive }) =>
                    `text-[13px] font-semibold transition-all ease-in-out duration-300 hover:text-[var(--color-primary)] ${
                      isActive
                        ? "text-[var(--color-primary)]"
                        : !onHome || scrolled
                          ? "text-black"
                          : "text-black"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Login / Logout */}
              {!isAdmin ? (
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `text-[13px] font-semibold transition-all duration-300 hover:text-[var(--color-primary)] ${
                      isActive
                        ? "text-[var(--color-primary)]"
                        : !onHome || scrolled
                          ? "text-black"
                          : "text-black"
                    }`
                  }
                >
                  Login
                </NavLink>
              ) : (
                <button
                  onClick={() => navigate("/admin")}
                  className="text-[13px] font-semibold text-white bg-[var(--color-primary)] px-4 py-2 rounded-md hover:bg-[var(--color-primary)]/90 transition"
                >
                  AdminPage
                </button>
              )}
            </ul>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className={`size-6 cursor-pointer transition-transform duration-300 ${
                  isMobileMenuOpen ? "rotate-90" : "rotate-0"
                }`}
                onClick={toggleMobileMenu}
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden absolute left-0 w-full bg-white shadow-lg transition-all duration-500 ease-in-out overflow-hidden ${
          isMobileMenuOpen
            ? "top-full max-h-96 opacity-100 translate-y-0"
            : "top-full max-h-0 opacity-0 -translate-y-4"
        }`}
      >
        <div className="container mx-auto px-3">
          <ul className="flex flex-col py-4">
            {navItems.map((item, index) => (
              <NavLink
                to={item.path}
                key={index}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `py-3 px-4 text-center border-b border-gray-100 last:border-b-0 transition-all duration-200 hover:bg-gray-50 hover:text-[var(--color-primary)] ${
                    isActive
                      ? "text-[var(--color-primary)] font-semibold"
                      : "text-gray-700"
                  }`
                }
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: isMobileMenuOpen
                    ? `slideInDown 0.3s ease-out forwards`
                    : "none",
                }}
              >
                {item.label}
              </NavLink>
            ))}

            {/* Login / Logout (mobile) */}
            {!isAdmin ? (
              <NavLink
                to="/login"
                onClick={closeMobileMenu}
                className="py-3 px-4 text-center transition-all duration-200 hover:bg-gray-50 text-gray-700 hover:text-[var(--color-primary)]"
              >
                Login
              </NavLink>
            ) : (
              <button
                onClick={() => navigate("/admin")}
                className="mx-4 my-3 py-3 rounded-md bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary)]/90 transition"
              >
                AdminPage
              </button>
            )}
          </ul>
        </div>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/20 z-[-1]"
          onClick={closeMobileMenu}
        />
      )}
    </div>
  );
}

export default Navbar;
