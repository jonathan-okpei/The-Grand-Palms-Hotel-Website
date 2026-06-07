/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

// Pages Modules
import Home from './components/Pages/Home';
import About from './components/Pages/About';
import Rooms from './components/Pages/Rooms';
import Dining from './components/Pages/Dining';
import Amenities from './components/Pages/Amenities';
import Events from './components/Pages/Events';
import Gallery from './components/Pages/Gallery';
import Testimonials from './components/Pages/Testimonials';
import FAQ from './components/Pages/FAQ';
import Contact from './components/Pages/Contact';

// Lucide Icons
import { MessageCircle, ArrowUp } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('standard');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scrolling to toggle "Back to Top" visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Instantly reset scroll to top on page navigate for a seamless cinematic reveal beginning
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [currentPage]);

  const handleOpenBooking = (roomId = 'standard') => {
    setSelectedRoomId(roomId);
    setIsBookingOpen(true);
  };

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerWhatsAppDialogue = () => {
    const textMsg = encodeURIComponent("Hello, I would like to inquire about staying at The Grand Palms Hotel.");
    window.open(`https://wa.me/2348012345678?text=${textMsg}`, '_blank');
  };

  // Switch-case renderer for current page active view
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            setCurrentPage={setCurrentPage}
            onOpenBooking={() => handleOpenBooking('standard')}
            onSelectRoom={handleSelectRoom}
          />
        );
      case 'about':
        return <About />;
      case 'rooms':
        return (
          <Rooms
            onOpenBooking={() => handleOpenBooking(selectedRoomId)}
            selectedRoomId={selectedRoomId}
            onSelectRoom={handleSelectRoom}
          />
        );
      case 'dining':
        return <Dining />;
      case 'amenities':
        return <Amenities />;
      case 'events':
        return <Events onOpenBooking={() => handleOpenBooking('executive')} />;
      case 'gallery':
        return <Gallery />;
      case 'testimonials':
        return <Testimonials />;
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <Home
            setCurrentPage={setCurrentPage}
            onOpenBooking={() => handleOpenBooking('standard')}
            onSelectRoom={handleSelectRoom}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-beige-50 flex flex-col justify-between overflow-x-hidden relative">
      
      {/* 5-STAR STICKY NAVIGATION BAR */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onOpenBooking={() => handleOpenBooking('standard')}
      />

      {/* CHOREOGRAPHED MULTI-PAGE VIEW DRAWER (AnimatePresence) */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, scale: 0.985, y: 22, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.99, y: -12, filter: 'blur(3px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ULTRA-LUXURY GLOBAL DIRECTORY FOOTER */}
      <Footer
        setCurrentPage={setCurrentPage}
        onOpenBooking={() => handleOpenBooking('standard')}
      />

      {/* RESERVATION INQUIRY MODAL OVERLAY */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedRoomId={selectedRoomId}
      />

      {/* 24/7 SITE-WIDE FLOATING WHATSAPP RECEPTION SPEED-DIAL */}
      <button
        id="sitewide-whatsapp-float"
        onClick={triggerWhatsAppDialogue}
        className="fixed bottom-6 right-6 z-40 p-4 bg-emerald-600 hover:bg-emerald-500 hover:scale-110 active:scale-95 text-white rounded-full shadow-2xl transition-all duration-300 md:bottom-8 md:right-8 flex items-center justify-center cursor-pointer group"
        aria-label="Direct Chat with Hotel Reception"
      >
        <MessageCircle className="w-6 h-6 animate-pulse" />
        
        {/* Floating tooltip label (Desktop only) */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-mono text-[10px] uppercase tracking-widest font-semibold block">
          Chat With Us
        </span>
      </button>

      {/* BACK TO TOP ASSISTANCE BUTTON */}
      {showScrollTop && (
        <button
          id="scroll-to-top-btn"
          onClick={scrollToTop}
          className="fixed bottom-24 right-7 z-40 p-2.5 bg-navy-950/80 hover:bg-navy-950 text-gold-300 rounded border border-gold-400/20 shadow-lg cursor-pointer transition-all hover:scale-105 active:scale-95"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </div>
  );
}
