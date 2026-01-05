import Link from "next/link"
import Image from "next/image"
import { Mail, Linkedin, Facebook, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-[#0f3460] to-[#16213e]">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <Image
                src="/logo.jpg"
                alt="Code Kshetra Solutions"
                width={40}
                height={40}
                className="h-10 w-10 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="text-xl font-bold text-white group-hover:text-[#53a8e2] transition-colors duration-300">
                Code Kshetra
              </span>
            </Link>
            <p className="text-sm text-white/70 leading-relaxed">
              Building Digital Solutions for a Smarter Future. Online-first IT company based in Nepal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/70 hover:text-[#53a8e2] transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-white/70 hover:text-[#53a8e2] transition-colors duration-200"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-sm text-white/70 hover:text-[#53a8e2] transition-colors duration-200"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/programs"
                  className="text-sm text-white/70 hover:text-[#53a8e2] transition-colors duration-200"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/70 hover:text-[#53a8e2] transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3">
              <li className="text-sm text-white/70">Web Development</li>
              <li className="text-sm text-white/70">App Development</li>
              <li className="text-sm text-white/70">Custom Software</li>
              <li className="text-sm text-white/70">UI/UX Design</li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Connect</h3>
            <div className="space-y-3">
              <a
                href="mailto:info.codekshetra@gmail.com"
                className="flex items-center gap-2 text-sm text-white/70 hover:text-[#53a8e2] transition-colors duration-200"
              >
                <Mail className="h-4 w-4" />
                info.codekshetra@gmail.com
              </a>
              <div className="flex gap-4 pt-2">
                <a
                  href="https://www.linkedin.com/in/code-क्षेत्र-476b863a2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-[#53a8e2] transition-all duration-200 hover:scale-110"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61585710898400"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-[#53a8e2] transition-all duration-200 hover:scale-110"
                >
                  <Facebook className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/code.kshetra/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-[#53a8e2] transition-all duration-200 hover:scale-110"
                >
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - fully horizontal */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-white/70 text-center sm:text-left">
              © {new Date().getFullYear()} Code Kshetra Solutions. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-sm text-white/70 hover:text-[#53a8e2] transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-white/70 hover:text-[#53a8e2] transition-colors duration-200">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
