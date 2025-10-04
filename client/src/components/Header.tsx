import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "@/lib/auth";
import { Shield, LogOut } from "lucide-react";

export function Header() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/book", label: "Book Service" },
    { path: "/track", label: "Track" },
    { path: "/dashboard", label: "Dashboard" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate rounded-lg px-3 py-2 -ml-3" data-testid="link-home">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">PestGuard Pro</span>
            </a>
          </Link>
          
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a>
                  <Button 
                    variant={location === item.path ? "secondary" : "ghost"}
                    data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Button>
                </a>
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <span className="hidden md:block text-sm text-muted-foreground">
                  {user.fullName}
                </span>
                <Button variant="ghost" size="icon" onClick={logout} data-testid="button-logout">
                  <LogOut className="h-5 w-5" />
                </Button>
              </>
            ) : (
              <Link href="/auth">
                <a>
                  <Button variant="default" data-testid="button-login-nav">
                    Login
                  </Button>
                </a>
              </Link>
            )}
            <ThemeToggle />
          </div>
        </div>
      </div>
      
      <div className="md:hidden border-t border-border">
        <nav className="flex items-center justify-around py-2 px-4">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a>
                <Button 
                  variant={location === item.path ? "secondary" : "ghost"}
                  size="sm"
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </Button>
              </a>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
