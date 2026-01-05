"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Courses", href: "/courses" },
  { name: "Programs", href: "/programs" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={
        isScrolled
          ? "sticky top-0 z-50 w-full transition-all duration-300 bg-white/95 backdrop-blur-md shadow-md"
          : "sticky top-0 z-50 w-full transition-all duration-300 bg-white border-b border-gray-200"
      }
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8" aria-label="Global">
        {/* Logo - Updated to use new Code-क्षेत्र logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="relative">
            <Image
              src="/logo.jpg"
              alt="Code Kshetra Solutions"
              width={48}
              height={48}
              className="h-12 w-12 transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Desktop navigation - horizontally aligned with even spacing */}
        <div className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[15px] font-medium text-gray-700 hover:text-[#0f3460] transition-colors duration-200 cursor-pointer"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden lg:block">
            <Button
              size="lg"
              className="bg-[#0f3460] hover:bg-[#1a4d7a] text-white font-semibold px-8 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
            >
              Get Started
            </Button>
          </Link>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-gray-700 hover:bg-gray-100"
          >
            <span className="sr-only">Open main menu</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden animate-in slide-in-from-top duration-200">
          <div className="space-y-1 px-4 pb-4 pt-2 bg-white border-t border-gray-200">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-lg px-4 py-3 text-base font-medium text-gray-700 hover:text-[#0f3460] hover:bg-gray-50 transition-all duration-200 cursor-pointer"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2">
              <Button
                asChild
                className="w-full bg-[#0f3460] hover:bg-[#1a4d7a] text-white font-semibold rounded-full cursor-pointer"
              >
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
