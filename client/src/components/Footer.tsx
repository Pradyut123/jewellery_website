import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary/30 pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-col">
              <span className="font-heading text-2xl font-bold tracking-widest text-primary">
                LUMIÈRE
              </span>
              <span className="text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">
                Joaillerie
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Crafting timeless elegance since 1985. Every piece tells a story of luxury, passion, and unparalleled craftsmanship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/collections">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                    All Collections
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/collections?category=Gold">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                    Gold Jewellery
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/collections?category=Diamond">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                    Diamond Collection
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                    Our Story
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-1 text-primary" />
                <span>123 Luxury Avenue,<br />Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>concierge@lumiere.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter (Mock) */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-background border border-border px-4 py-2 rounded-sm text-sm focus:outline-none focus:border-primary transition-colors"
              />
              <button className="bg-primary text-primary-foreground text-sm uppercase tracking-wider py-2 font-medium hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2024 Lumière Joaillerie. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
