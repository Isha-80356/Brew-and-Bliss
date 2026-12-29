
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Coffee,
  ShoppingBag,
  Menu,
  X,
  User,
  LogOut
} from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../context/StoreContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { cartCount, user, logout } = useStore();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `transition-colors duration-300 hover:text-[#d4a56a] ${
      isActive ? "text-[#d4a56a]" : "text-[#e9ded3]"
    }`;

  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    closeMenu();
  };

  const mobileLinkClass =
    "block py-2 text-[#e9ded3] transition-colors duration-300 hover:text-[#d4a56a]";

  return (
    <header className="sticky top-0 z-50 border-b border-[#45362a] bg-[#17120f]/95 backdrop-blur-xl">

      <div className="container-width flex h-16 items-center justify-between gap-3 px-4 sm:h-20">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <Coffee className="text-[#d4a56a]" size={28} />

          <span className="font-['Playfair_Display'] text-xl font-bold text-[#f5eee6] sm:text-2xl">
            Brew <span className="text-[#d4a56a]">&</span> Bliss
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/menu" className={linkClass}>Our Menu</NavLink>

          {user && (
            <NavLink to="/orders" className={linkClass}>
              My Orders
            </NavLink>
          )}

          {user?.role === "admin" && (
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
          )}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-5 lg:flex">

          {user ? (
            <>
              <span className="text-sm text-[#d4a56a]">
                Hi, {user.name}
              </span>

              <button
                onClick={handleLogout}
                title="Logout"
                className="transition hover:text-[#d4a56a]"
              >
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              title="Login"
              className="transition hover:text-[#d4a56a]"
            >
              <User size={21} />
            </Link>
          )}

          <Link to="/cart" className="relative">
            <ShoppingBag size={22} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#c99a62] text-xs font-bold text-black">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-5 lg:hidden">

          <Link to="/cart" className="relative">
            <ShoppingBag size={22} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#c99a62] text-xs font-bold text-black">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="rounded-lg p-1 transition hover:text-[#d4a56a]"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#45362a] bg-[#211a15] lg:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">

              <NavLink
                to="/"
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                Home
              </NavLink>

              <NavLink
                to="/menu"
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                Our Menu
              </NavLink>

              {user && (
                <NavLink
                  to="/orders"
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  My Orders
                </NavLink>
              )}

              {user?.role === "admin" && (
                <NavLink
                  to="/admin"
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  Admin Dashboard
                </NavLink>
              )}

              <div className="my-2 border-t border-[#45362a]" />

              {user ? (
                <>
                  <p className="text-sm text-[#d4a56a]">
                    Logged in as {user.name}
                  </p>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 py-2 text-left text-[#e9ded3] transition hover:text-[#d4a56a]"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  <span className="flex items-center gap-2">
                    <User size={18} />
                    Login / Register
                  </span>
                </Link>
              )}

            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </header>
  );
}
