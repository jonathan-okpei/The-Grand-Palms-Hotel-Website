/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, CalendarRange } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'rooms', label: 'Rooms & Suites' },
    { id: 'dining', label: 'Dining' },
    { id: 'amenities', label: 'Amenities' },
    { id: 'events', label: 'Events' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId: PageId) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'bg-beige-50/95 border-b border-beige-200 shadow-sm py-2'
          : 'bg-beige-50/90 backdrop-blur-md border-b border-beige-200/80 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand Brand - Styled as Artistic Editorial Header */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex flex-col items-start cursor-pointer text-left focus:outline-none group"
          >
            <span className="font-serif text-lg sm:text-2xl font-light tracking-[0.12em] text-navy-950 group-hover:text-gold-500 transition-colors leading-none">
              THE GRAND PALMS
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.35em] text-gold-500 group-hover:text-gold-600 transition-colors mt-1 pl-0.5">
              LEKKI · LAGOS
            </span>
          </button>
 
          {/* Desktop Navigation Links - Highly Tracked Minimalist Uppercase */}
          <div className="hidden lg:flex items-center space-x-1.5 xl:space-x-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  id={`nav-link-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-2.5 py-1.5 text-[11px] font-sans uppercase tracking-[0.18em] transition-colors cursor-pointer focus:outline-none ${
                    isActive
                      ? 'text-gold-500 font-bold'
                      : 'text-navy-900 hover:text-gold-500'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[1.5px] bg-gold-400" />
                  )}
                </button>
              );
            })}
          </div>
 
          {/* Quick CTAs (Desktop) */}
          <div className="hidden lg:flex items-center space-x-5">
            <a
              id="header-phone-link"
              href="tel:+2348012345678"
              className="flex items-center gap-1.5 text-navy-900 hover:text-gold-500 transition-colors font-mono text-[10px] uppercase tracking-wider"
            >
              <Phone className="w-3.5 h-3.5 text-gold-500" />
              <span>+234 801 234 5678</span>
            </a>
            
            <button
              id="nav-book-now-btn"
              onClick={onOpenBooking}
              className="bg-navy-950 text-white px-7 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-gold-500 hover:text-navy-950 transition-colors duration-300 font-semibold shadow-sm focus:outline-none flex items-center gap-2"
            >
              <CalendarRange className="w-3.5 h-3.5" />
              <span>Book Stay</span>
            </button>
          </div>

          {/* Mobile Menu & Call buttons */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              id="mobile-phone-btn"
              onClick={() => window.open('tel:+2348012345678')}
              className="p-2 text-navy-950 hover:text-gold-500 transition-all rounded-full bg-white border border-beige-200 shadow-sm"
              aria-label="Call Hotel"
            >
              <Phone className="w-4 h-4 text-gold-500" />
            </button>

            <button
              id="mobile-book-btn"
              onClick={onOpenBooking}
              className="px-3 py-1.5 bg-navy-950 hover:bg-gold-500 text-white hover:text-navy-950 font-mono text-[10px] uppercase tracking-wider rounded-sm transition-colors"
            >
              Book
            </button>

            <button
              id="mobile-hamburger-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-navy-950 hover:text-gold-500 transition-all focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-beige-50 border-b border-beige-200 shadow-xl overflow-y-auto max-h-[85vh]">
          <div className="px-4 py-6 space-y-2 flex flex-col">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  id={`mobile-nav-link-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-3 text-left border-b border-beige-200/50 font-sans text-xs uppercase tracking-[0.18em] transition-colors focus:outline-none ${
                    isActive ? 'text-gold-500 font-bold pl-2' : 'text-navy-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            
            <div className="pt-6 pb-2 text-center flex flex-col gap-3">
              <p className="text-light text-xs text-navy-600 font-mono">
                12 Admiralty Crescent, Lekki Phase 1, Lagos
              </p>
              <a
                id="mobile-drawer-tel"
                href="tel:+2348012345678"
                className="text-gold-500 hover:text-gold-600 font-mono text-sm underline tracking-wider"
              >
                +234 801 234 5678
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
