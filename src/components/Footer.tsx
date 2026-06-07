/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId } from '../types';
import { MapPin, Mail, Phone, Calendar, Clock, ShieldCheck, Milestone } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
  onOpenBooking: () => void;
}

export default function Footer({ setCurrentPage, onOpenBooking }: FooterProps) {
  
  const handlePageSelect = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-section" className="bg-navy-950 text-beige-100 border-t border-beige-200/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: About the Brand */}
          <div className="space-y-4">
            <span className="font-serif text-2xl tracking-[0.14em] text-gold-400 block">
              THE GRAND PALMS
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-beige-400 block -mt-2">
              LEKKI · LAGOS
            </span>
            <p className="text-sm font-sans font-light leading-relaxed text-beige-300 pt-2">
              Where sophisticated elegance meets authentic 5-star Nigerian hospitality. Enjoy an exquisite oasis of tranquility and curated experiences.
            </p>
            <div className="pt-2 flex gap-4 text-xs font-mono text-gold-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                SSL Protocol Secured
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Directory (Sitemap) */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400 mb-6 font-medium">
              Explore Retreat
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-3 font-mono text-[12px] uppercase tracking-wider">
              <button
                id="footer-nav-home"
                onClick={() => handlePageSelect('home')}
                className="text-left text-beige-300 hover:text-gold-400 transition-colors focus:outline-none"
              >
                Home
              </button>
              <button
                id="footer-nav-about"
                onClick={() => handlePageSelect('about')}
                className="text-left text-beige-300 hover:text-gold-400 transition-colors focus:outline-none"
              >
                About Us
              </button>
              <button
                id="footer-nav-rooms"
                onClick={() => handlePageSelect('rooms')}
                className="text-left text-beige-300 hover:text-gold-400 transition-colors focus:outline-none"
              >
                Suites
              </button>
              <button
                id="footer-nav-dining"
                onClick={() => handlePageSelect('dining')}
                className="text-left text-beige-300 hover:text-gold-400 transition-colors focus:outline-none"
              >
                Dining
              </button>
              <button
                id="footer-nav-amenities"
                onClick={() => handlePageSelect('amenities')}
                className="text-left text-beige-300 hover:text-gold-400 transition-colors focus:outline-none"
              >
                Leisure
              </button>
              <button
                id="footer-nav-events"
                onClick={() => handlePageSelect('events')}
                className="text-left text-beige-300 hover:text-gold-400 transition-colors focus:outline-none"
              >
                Events
              </button>
              <button
                id="footer-nav-gallery"
                onClick={() => handlePageSelect('gallery')}
                className="text-left text-beige-300 hover:text-gold-400 transition-colors focus:outline-none"
              >
                Gallery
              </button>
              <button
                id="footer-nav-contact"
                onClick={() => handlePageSelect('contact')}
                className="text-left text-beige-300 hover:text-gold-400 transition-colors focus:outline-none"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Column 3: Contact & Location */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400 mb-6 font-medium">
              The Address
            </h4>
            <ul className="space-y-3.5 text-sm font-sans font-light text-beige-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  12 Admiralty Crescent,<br />
                  Lekki Phase 1, Lagos, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:+2348012345678" className="hover:text-gold-400 transition-colors">
                  +234 (0) 801 234 5678
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:reservations@grandpalmshotel.com" className="hover:text-gold-400 transition-colors">
                  reservations@grandpalmshotel.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Curated Service Commitment */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400 mb-6 font-medium">
              Inquiries & Bookings
            </h4>
            <p className="text-xs text-beige-300 font-sans font-light leading-relaxed mb-4">
              To request a private viewing, plan your corporate gala or reserve an exclusive guest experience:
            </p>
            <div className="space-y-2">
              <button
                id="footer-cta-booking"
                onClick={onOpenBooking}
                className="w-full py-2.5 bg-transparent hover:bg-gold-500 hover:text-navy-950 border border-gold-400/50 text-gold-400 font-mono text-[11px] uppercase tracking-wider rounded-sm transition-all duration-300 cursor-pointer"
              >
                Inquire Online
              </button>
              <div className="flex justify-between text-[11px] font-mono text-beige-400 px-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gold-400" />
                  Checks: 2:00 PM
                </span>
                <span>Checkout: 12:00 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Trust Badges & Awards Row */}
        <div className="border-t border-navy-800 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-beige-400">
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <span className="border border-gold-400/20 px-2 py-0.5 rounded text-[10px] text-gold-400 tracking-wider">
              5-STAR LUXURY
            </span>
            <span className="border border-gold-400/20 px-2 py-0.5 rounded text-[10px] text-gold-400 tracking-wider">
              LEKKI ELITE AWARDS
            </span>
            <span className="border border-gold-400/20 px-2 py-0.5 rounded text-[10px] text-gold-400 tracking-wider">
              ECO RESPONSIBLE
            </span>
          </div>
          <div className="text-center sm:text-right font-sans font-light text-[11px]">
            &copy; {currentYear} The Grand Palms Hotel Lagos. All Rights Reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
