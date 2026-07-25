"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, ChevronRight, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { toggleMobileMenu, setMobileMenuOpen } from "@/redux/slices/uiSlice";
import { setUser, logout } from "@/redux/slices/authSlice";
import { authApi } from "@/services/api";
import { getInitials } from "@/lib/utils";
import Container from "../common/Container";
import Button from "../ui/Button";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Courses", href: "/courses" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch session on load
  useEffect(() => {
    if (!user) {
      authApi.getMe()
        .then((res) => {
          if (res.success) {
            const u = res.data as any;
            dispatch(setUser({
              id: u._id,
              name: u.name,
              email: u.email,
              role: u.role,
              avatar: typeof u.avatar === "string" ? u.avatar : u.avatar?.url,
            }));
          }
        })
        .catch(() => {});
    }
  }, [user, dispatch]);

  // Close mobile menu on navigate
  useEffect(() => {
    dispatch(setMobileMenuOpen(false));
  }, [pathname, dispatch]);

  const toggleThemeMode = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      // ignore
    }
    dispatch(logout());
    router.push("/");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b",
        scrolled
          ? "glass shadow-xs border-border/80 py-3"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <Container className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="h-9 w-9 rounded-xl bg-accent flex items-center justify-center font-bold text-white text-lg tracking-wider group-hover:scale-105 transition-transform shadow-md shadow-accent/20">
            KK
          </span>
          <span className="font-heading font-black text-xl tracking-tight text-foreground group-hover:opacity-85 transition-opacity">
            IT<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors text-muted-foreground hover:text-foreground",
                  isActive && "text-foreground font-bold"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="absolute inset-0 bg-muted/40 rounded-lg -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions Button Group */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          {mounted && (
            <button
              onClick={toggleThemeMode}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            >
              {resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          )}

          {/* User Profile / Auth Action */}
          <div className="hidden sm:flex items-center gap-3">
            {isAuthenticated && user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="gap-2 font-bold uppercase tracking-wider text-xs">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Button>
                </Link>
                <Link href="/dashboard/profile" className="flex items-center gap-2 group shrink-0">
                  <div className="h-8 w-8 rounded-full bg-accent/10 overflow-hidden ring-2 ring-accent/20 group-hover:ring-accent/40 transition-all flex items-center justify-center">
                    {user.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-xs font-bold text-accent">
                        {getInitials(user.name)}
                      </span>
                    )}
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg hover:bg-red-500/10 text-muted-foreground hover:text-red-500 cursor-pointer transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm" className="font-bold text-xs uppercase tracking-wider">
                    Sign In
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary" size="sm" className="font-bold text-xs uppercase tracking-wider">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => dispatch(toggleMobileMenu())}
            className="lg:hidden p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Full Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-card border-b border-border shadow-xl py-6"
          >
            <Container className="flex flex-col gap-4 text-left">
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors",
                      pathname === link.href && "text-foreground bg-muted/80 font-bold"
                    )}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/55" />
                  </Link>
                ))}
              </div>

              <div className="border-t border-border/80 pt-4 flex flex-col gap-3">
                {isAuthenticated && user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 px-3">
                      <div className="h-10 w-10 rounded-full bg-accent/10 overflow-hidden ring-2 ring-accent/20 flex items-center justify-center shrink-0">
                        {user.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                        ) : (
                          <span className="text-sm font-bold text-accent">
                            {getInitials(user.name)}
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-foreground">{user.name}</div>
                        <div className="text-xs text-muted-foreground font-semibold">{user.email}</div>
                      </div>
                    </div>
                    <Link href="/dashboard" className="w-full block">
                      <Button variant="outline" className="w-full gap-2 justify-center font-bold">
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Button>
                    </Link>
                    <Button variant="ghost" onClick={handleLogout} className="w-full text-red-500 hover:bg-red-500/10 font-bold justify-center gap-2">
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link href="/login" className="w-full">
                      <Button variant="outline" className="w-full font-bold">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register" className="w-full">
                      <Button variant="primary" className="w-full font-bold">
                        Get Started
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// Inline helper for classname utilities since import is absolute
function cn(...inputs: any[]) {
  const { twMerge } = require("tailwind-merge");
  const { clsx } = require("clsx");
  return twMerge(clsx(inputs));
}
