import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useLiveNotifications } from "@/hooks/useLiveNotifications";

export function AppLayout() {
  const location = useLocation();
  useLiveNotifications(true);

  // Define explicitly allowed public routes that require this specific header layout
  const allowedHeaderPaths = ["/", "/login", "/signup", "/forgot-password", "/forgetpassword"];
  const shouldShowHeader = allowedHeaderPaths.includes(location.pathname);

  // Shared active/inactive class styles for navigation links
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 active:scale-95 ${
      isActive
        ? "bg-primary text-on-primary shadow-sm"
        : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
    }`;

  return (
    <div className="min-h-screen bg-white text-on-background font-body-lg flex flex-col">
      {/* Sticky Glass Navbar - Rendered conditionally based on your route matrix */}
      {shouldShowHeader && (
        <motion.header 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          className="sticky top-0 z-50 w-full bg-surface/70 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm h-16 transition-all"
        >
          <div className="flex items-center justify-between px-4 md:px-8 w-full max-w-7xl mx-auto h-full">
            <motion.div 
              className="flex items-center gap-8"
              whileHover={{ scale: 1.02 }}
            >
              <Link 
                className="font-display text-xl md:text-2xl font-bold gradient-text tracking-tight" 
                to="/"
              >
                CampusCart
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                {['Features', 'How It Works', 'Pricing'].map((item) => (
                  <motion.a
                    key={item}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors relative group"
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 gradient-bg transition-all duration-300 group-hover:w-full"></span>
                  </motion.a>
                ))}
              </nav>
            </motion.div>
            <div className="flex items-center gap-3">
              <Link className="text-button text-sm text-primary px-3 py-2 hover:bg-surface-container-low transition-all rounded-xl" to="/login">
                Log In
              </Link>
              <Link className="text-button text-sm bg-primary text-on-primary px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all relative overflow-hidden group" to="/signup">
                <span className="relative z-10">Claim Store</span>
                <div className="absolute inset-0 gradient-bg opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer"></div>
              </Link>
            </div>
          </div>
        </motion.header>
      )}

      {/* Main Layout Shell Viewport */}
      <main className="flex-1 w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
        <Outlet />
      </main>
    </div>
  );
}
