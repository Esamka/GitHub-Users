import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react"; // حطها أعلى الملف مع باقي الاستيرادات
import gitHubLogo from "@/assets/gitHub.png";

export default function Layout() {
  const navigate = useNavigate();
  const [logged, setLogged] = useState(auth.isAuthenticated());

  useEffect(() => {
    const interval = setInterval(() => setLogged(auth.isAuthenticated()), 400);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    auth.logout();
    navigate({ to: "/login", replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Navbar */}
      <header className="border-b bg-card/60 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto flex items-center justify-between py-4 px-4 md:px-8 lg:px-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold text-xl tracking-tight text-black italic"
          >
            <img src={gitHubLogo} alt="GitHub" className="w-7 h-7" />
            GitHub
          </Link>

          {/* Navigation */}
          <NavigationMenu>
            <NavigationMenuList className="flex items-center gap-3 md:gap-6">
              <NavigationMenuItem>
                <Link
                  to="/"
                  className="hover:text-primary transition-colors font-medium"
                >
                  Home
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/users"
                  className="hover:text-primary transition-colors font-medium"
                >
                  Users
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                {logged ? (
                  <Button
                    onClick={handleLogout}
                    variant="ghost"
                    className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-500 hover:text-red-600 hover:bg-transparent transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </Button>
                ) : (
                  <Link
                    to="/login"
                    className="hover:text-primary transition-colors font-medium"
                  >
                    Login
                  </Link>
                )}
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 w-full p-0 m-0">
        <Outlet />
      </main>
    </div>
  );
}
