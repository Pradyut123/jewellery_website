import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/collections", label: "Collections" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <div className="flex flex-col items-center cursor-pointer group">
            <span className="font-heading text-2xl font-bold tracking-widest text-primary group-hover:text-primary/80 transition-colors">
              LUMIÈRE
            </span>
            <span className="text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">
              Joaillerie
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={cn(
                  "text-sm uppercase tracking-wider font-medium cursor-pointer transition-colors hover:text-primary relative after:absolute after:bottom-[-4px] after:left-0 after:h-[1px] after:w-0 after:bg-primary after:transition-all hover:after:w-full",
                  location === link.href
                    ? "text-primary after:w-full"
                    : "text-foreground/80"
                )}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Mobile Nav Trigger */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-transparent">
                <Menu className="h-6 w-6 text-foreground" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l-primary/20">
              <div className="flex flex-col gap-8 mt-12">
                <div className="flex flex-col items-center mb-8">
                  <span className="font-heading text-3xl font-bold tracking-widest text-primary">
                    LUMIÈRE
                  </span>
                </div>
                <nav className="flex flex-col gap-6 items-center">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <span
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "text-lg uppercase tracking-wider font-medium cursor-pointer transition-colors hover:text-primary",
                          location === link.href ? "text-primary" : "text-foreground/80"
                        )}
                      >
                        {link.label}
                      </span>
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
