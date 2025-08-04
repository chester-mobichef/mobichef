"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, User, ChefHat, Calendar, MessageCircle, Settings } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/chefs", label: "Find Chefs" },
    { href: "/catering-request", label: "Catering" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/integrations", label: "Integrations" }
  ];

  const userMenuItems = [
    { href: "/chef-dashboard", label: "Chef Dashboard", icon: ChefHat },
    { href: "/messages", label: "Messages", icon: MessageCircle },
    { href: "/admin", label: "Admin Panel", icon: Settings }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <ChefHat className="h-8 w-8 mobichef-green" />
            <span className="text-2xl font-bold mobichef-green">MobiChef</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* User Menu Dropdown */}
          <div className="relative group">
            <Button variant="ghost" size="sm" className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>Dashboard</span>
            </Button>

            {/* Dropdown Menu */}
            <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="py-2">
                {userMenuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-2 px-4 py-2 text-sm hover:bg-muted transition-colors"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
                <div className="border-t border-border my-2"></div>
                <Link
                  href="/login"
                  className="flex items-center space-x-2 px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  <User className="h-4 w-4" />
                  <span>Sign In</span>
                </Link>
              </div>
            </div>
          </div>

          <Button size="sm" className="bg-mobichef-green hover:bg-mobichef-green/90" asChild>
            <Link href="/become-chef">Become a Chef</Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/book-chef">Book a Chef</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="flex items-center space-x-2 mb-6">
                <ChefHat className="h-8 w-8 mobichef-green" />
                <span className="text-2xl font-bold mobichef-green">MobiChef</span>
              </Link>

              {/* Main Navigation */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Navigation</h4>
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-lg font-medium text-foreground/70 hover:text-foreground transition-colors block"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* User Dashboard */}
              <div className="space-y-3 pt-4 border-t border-border">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Dashboard</h4>
                {userMenuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-3 text-lg font-medium text-foreground/70 hover:text-foreground transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-6 space-y-3 border-t border-border">
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <User className="h-4 w-4 mr-2" />
                    Sign In
                  </Link>
                </Button>
                <Button className="w-full bg-mobichef-green hover:bg-mobichef-green/90" asChild>
                  <Link href="/become-chef" onClick={() => setIsOpen(false)}>
                    <ChefHat className="h-4 w-4 mr-2" />
                    Become a Chef
                  </Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/book-chef" onClick={() => setIsOpen(false)}>
                    <Calendar className="h-4 w-4 mr-2" />
                    Book a Chef
                  </Link>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
