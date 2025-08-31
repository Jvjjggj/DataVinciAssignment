import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left section */}
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>

            {/* Which Manuka button - hidden on mobile */}
            <Button
              variant="outline"
              className="hidden lg:flex text-xs px-3 py-1 h-8 rounded-full border-gray-300 text-gray-600 hover:bg-gray-50"
            >
              WHICH MANUKA IS FOR ME?
            </Button>
          </div>

          {/* Center - Logo and Navigation */}
          <div className="flex items-center space-x-8">
            {/* Desktop Navigation - Left */}
            <nav className="hidden md:flex items-center space-x-6">
              <a
                href="#"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Shop
              </a>
              <a
                href="#"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Explore
              </a>
            </nav>

            {/* Logo */}
            <div className="flex items-center space-x-2">
              {/* Fern leaf icon */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-gray-800"
              >
                <path
                  d="M12 2C12 2 15 4 15 8C15 10 14 11 12 12C10 11 9 10 9 8C9 4 12 2 12 2Z"
                  fill="currentColor"
                />
                <path
                  d="M12 12C12 12 16 13 18 16C19 17 18 19 17 20C15 21 13 20 12 18C11 20 9 21 7 20C6 19 5 17 6 16C8 13 12 12 12 12Z"
                  fill="currentColor"
                />
                <path
                  d="M12 12L12 22"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="text-center">
                <div className="text-xs font-semibold tracking-wider text-gray-800">
                  NEW ZEALAND
                </div>
                <div className="text-xs font-semibold tracking-wider text-gray-800">
                  HONEY CO.
                </div>
              </div>
            </div>

            {/* Desktop Navigation - Right */}
            <nav className="hidden md:flex items-center space-x-6">
              <a
                href="#"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                About
              </a>
              <a
                href="#"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Rewards
              </a>
              <a
                href="#"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Contact
              </a>
            </nav>
          </div>

          {/* Right section */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-600 hover:text-gray-900"
            >
              <User className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-600 hover:text-gray-900"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-600 hover:text-gray-900 relative"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-2 -right-2 bg-orange-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Button
                variant="ghost"
                className="w-full justify-start text-sm font-medium text-gray-700"
              >
                WHICH MANUKA IS FOR ME?
              </Button>
              <a
                href="#"
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Shop
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Explore
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                About
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Rewards
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
