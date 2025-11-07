import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, ShoppingCart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2" data-testid="link-home">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">D</span>
            </div>
            <span className="text-2xl font-bold text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Dentico
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#practice" className="text-foreground hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="link-practice">
              Our Practice
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-foreground hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="button-treatments-dropdown">
                  Treatments
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem data-testid="menu-invisalign">Invisalign</DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-space-maintainers">Space Maintainers</DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-lingual-braces">Lingual Braces</DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-ceramic-braces">Ceramic Braces</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="#appointment" className="text-foreground hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="link-appointment">
              Appointment
            </Link>
            
            <Link href="#contact" className="text-foreground hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="link-contact">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t" data-testid="mobile-menu">
            <div className="flex flex-col gap-2">
              <Link href="#practice" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-practice">
                Our Practice
              </Link>
              <Link href="#treatments" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-treatments">
                Treatments
              </Link>
              <Link href="#appointment" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-appointment">
                Appointment
              </Link>
              <Link href="#contact" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-contact">
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
