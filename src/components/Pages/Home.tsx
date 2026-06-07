/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId } from '../../types';
import {
  Award,
  MapPin,
  Utensils,
  Sparkles,
  Briefcase,
  Users,
  ShieldCheck,
  ChevronRight,
  Wifi,
  Coffee,
  Waves,
  Wine,
  Hammer,
  Grid,
  ChevronLeft,
  Star,
  MessageCircle,
  PhoneCall
} from 'lucide-react';

interface HomeProps {
  setCurrentPage: (page: PageId) => void;
  onOpenBooking: () => void;
  onSelectRoom: (roomId: string) => void;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80',
    title: 'Experience World-Class Luxury in Lekki',
    sub: 'The Grand Palms Hotel combines refined elegance, exceptional hospitality, and premium comfort for unforgettable stays.'
  },
  {
    image: 'https://26606987.fs1.hubspotusercontent-eu1.net/hubfs/26606987/Imported_Blog_Media/this-way-please-your-hotel-rooms-are-ready-2025-06-30-23-50-25-utc-1.jpg',
    title: 'A Sanctuary of Sophisticated Stays',
    sub: 'Immerse yourself in our bespoke custom rooms and premier attention to detail.'
  },
  {
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=80',
    title: 'Bask Beside Our Iconic Infinity Pool',
    sub: 'Enjoy panoramic skyline views, chilled champagne, and premium cabana lounging.'
  },
  {
    image: 'https://lesroches.edu/wp-content/uploads/2024/07/GettyImages-1169550621-e1720619046842.jpg',
    title: 'Exquisite Culinary Masterpieces',
    sub: 'Indulge in award-winning African fusion fine dining prepared by master chefs.'
  },
  {
    image: 'https://media.istockphoto.com/id/2057973065/photo/welcome-to-our-hotel.jpg?s=612x612&w=0&k=20&c=SUUhvbHY5O41Fl7s7arXo6QbOsGz0r9QSlW650x7F9c=',
    title: 'VIP Lounge & Dedicated Concierge',
    sub: 'Designed for corporate high-flyers, local elite, and worldly tourists.'
  }
];

const HIGHLIGHTS = [
  {
    icon: Award,
    title: '5-Star Hospitality',
    desc: 'Bespoke custom greetings and round-the-clock absolute premium personalized butler services.'
  },
  {
    icon: MapPin,
    title: 'Prime Lekki Location',
    desc: 'Nestled securely in Lekki Phase 1 layout, giving instant elite access to commercial Lagos hubs.'
  },
  {
    icon: Utensils,
    title: 'Award-Winning Dining',
    desc: 'The Palms signature menus featuring international fusion and Nigerian gourmet culinary art.'
  },
  {
    icon: Sparkles,
    title: 'Luxury Spa Experience',
    desc: 'Immersive therapeutic body treatments, volcanic hot stones, and custom skincare wraps.'
  },
  {
    icon: Briefcase,
    title: 'Business-Friendly',
    desc: 'Executive meeting suites, reliable digital infrastructures, and private lounges.'
  },
  {
    icon: Users,
    title: 'Personalized Guest Care',
    desc: 'Dedicated itinerary planning, luxury airport transfers, and customized private tours.'
  }
];

const ROOMS_PREVIEW = [
  {
    id: 'standard',
    name: 'Standard Room',
    price: '$250',
    desc: 'Comfortable elegance with premium bedding, a luxury work desk, smart TV, and skyline views.',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    price: '$400',
    desc: 'Spacious high-floor accommodation with enhanced custom furnishings and curated premium toiletries.',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    price: '$750',
    desc: 'Separate exquisite living area, boardroom workstation, fully private balcony, and panoramic vistas.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'presidential',
    name: 'Presidential Suite',
    price: '$1,500',
    desc: 'Ultra-luxury double layout with elite concierge services, formal dining room, and custom master bath.',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'
  }
];

const AMENITIES_PREVIEW = [
  { title: 'Infinity Pool', icon: Waves },
  { title: 'Fine Dining', icon: Utensils },
  { title: 'Sky Lounge Bar', icon: Wine },
  { title: 'Conference Hall', icon: Briefcase },
  { title: 'Fitness Gym', icon: Hammer },
  { title: 'Premium Spa', icon: Sparkles },
  { title: 'Free High-Speed Wi-Fi', icon: Wifi },
  { title: '24-Hour Room Service', icon: Coffee }
];

const TESTIMONIALS = [
  {
    quote: '"The absolute peak of Lagos luxury. The attention from the butler staff was impeccable, and watching sunset from the Sky Lounge was breathtaking."',
    author: 'Kelechi Onyeama',
    role: 'CEO, West Africa Corp',
    stars: 5
  },
  {
    quote: '"My international executives stayed at The Grand Palms for our annual conference. Cleanliness, tech integration, and security exceeded all expectations."',
    author: 'Elena Rostova',
    role: 'Regional HR Director',
    stars: 5
  },
  {
    quote: '"A breathtaking sanctuary. The spa therapy was refreshing and the Presidential suite feels like an elegant private palace. Highly recommended."',
    author: 'Dr. Tunde Alabi',
    role: 'Private Investor',
    stars: 5
  }
];

export default function Home({ setCurrentPage, onOpenBooking, onSelectRoom }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, []);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const triggerWhatsApp = () => {
    const textMsg = encodeURIComponent('Hello, I would like to inquire about staying at The Grand Palms Hotel.');
    window.open(`https://wa.me/2348012345678?text=${textMsg}`, '_blank');
  };

  return (
    <div className="space-y-0">
      
      {/* 1. HERO SLIDESHOW (Cinematic Ken Burns aspect ratio is screenwide / fullscreen) */}
      <section id="hero-slider-section" className="relative h-screen overflow-hidden flex items-center justify-center">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <div className="absolute inset-0 bg-navy-950/50 z-10" />
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-110 translate-y-2' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Hero Caption panel */}
        <div className="relative z-20 text-center max-w-4xl px-4 sm:px-6 lg:px-8 text-white space-y-6 pt-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-500/15 border border-gold-400/30 rounded-full text-gold-300 font-mono text-[10px] uppercase tracking-[0.2em] animate-pulse">
            <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
            <span>Redefining Atlantic Elegance</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-light tracking-tight text-beige-50">
            {HERO_SLIDES[currentSlide].title}
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl font-sans font-light text-beige-100 max-w-2xl mx-auto leading-relaxed">
            {HERO_SLIDES[currentSlide].sub}
          </p>

          <div className="pt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              id="hero-cta-contact-us"
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-950 hover:scale-105 transition-all duration-300 rounded-sm font-mono text-xs uppercase tracking-widest font-semibold cursor-pointer shadow-lg"
            >
              Contact Us
            </button>
            <button
              id="hero-cta-view-suites"
              onClick={() => {
                setCurrentPage('rooms');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:bg-white/10 text-white border border-white/50 hover:border-white transition-all duration-300 rounded-sm font-mono text-xs uppercase tracking-widest cursor-pointer"
            >
              Explore Rooms
            </button>
          </div>
        </div>

        {/* Indicator Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2.5">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === currentSlide ? 'bg-gold-400 w-8' : 'bg-white/40'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. WHY CHOOSE US (Luxury Benefits cards with elegant entry-glow) */}
      <section id="benefits-section" className="py-24 bg-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-gold-500 text-[11px] uppercase tracking-[0.3em] block font-bold">
              Unrivaled Grandeur
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-light tracking-[0.06em] text-navy-950 leading-tight">
              Prestige Hospitality <span className="italic">Redefined</span>
            </h2>
            <div className="w-16 h-[1px] bg-beige-200 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HIGHLIGHTS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-beige-200/60 rounded p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col group"
                >
                  <div className="w-12 h-12 rounded bg-navy-900/5 flex items-center justify-center mb-6 group-hover:bg-navy-950 transition-colors">
                    <IconComp className="w-6 h-6 text-gold-500 group-hover:text-gold-300 transition-colors" />
                  </div>
                  <h3 className="font-serif text-lg text-navy-950 mb-3 block group-hover:text-gold-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm font-sans font-light leading-relaxed text-navy-800">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. FEATURED ROOMS PREVIEW */}
      <section id="rooms-preview-section" className="py-24 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-6">
            <div className="space-y-3">
              <span className="text-gold-400 text-[11px] uppercase tracking-[0.3em] block font-bold">
                Selected Sanctuaries
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-light tracking-[0.06em] text-beige-50">
                The Luxury <span className="italic">Collection</span>
              </h2>
            </div>
            <button
              id="view-all-suites-btn"
              onClick={() => {
                setCurrentPage('rooms');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-mono uppercase tracking-[0.14em] text-gold-300 hover:text-white transition-colors flex items-center gap-1 focus:outline-none"
            >
              <span>View All Suites</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROOMS_PREVIEW.map((room) => (
              <div
                key={room.id}
                className="bg-navy-900 rounded-sm border border-gold-300/10 overflow-hidden group flex flex-col h-full hover:border-gold-300/30 transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-navy-950/90 text-gold-300 px-3 py-1 rounded font-mono text-[11px] uppercase tracking-wider border border-gold-400/20">
                    {room.price} <span className="text-[9px] text-beige-300 block font-light text-center">per night</span>
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg text-beige-100 group-hover:text-gold-300 transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-xs font-sans font-light text-beige-300 leading-relaxed line-clamp-3">
                      {room.desc}
                    </p>
                  </div>

                  <div className="pt-2 flex gap-2">
                    <button
                      id={`preview-room-details-${room.id}`}
                      onClick={() => {
                        onSelectRoom(room.id);
                        setCurrentPage('rooms');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex-1 py-2 text-center text-[10px] font-mono uppercase tracking-wider text-beige-200 border border-beige-400/20 hover:border-gold-300 hover:text-gold-300 transition-all"
                    >
                      Details
                    </button>
                    <button
                      id={`preview-room-book-${room.id}`}
                      onClick={onOpenBooking}
                      className="flex-1 py-2 text-center text-[10px] bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono font-medium uppercase tracking-wider transition-all"
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. LEISURE AMENITIES PREVIEW */}
      <section id="amenities-preview-section" className="py-24 bg-beige-50 border-t border-beige-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-gold-500 text-[11px] uppercase tracking-[0.3em] block font-bold">
              Curated Leisure
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-light tracking-[0.06em] text-navy-950">
              Exclusive <span className="italic">Leisure Amenities</span>
            </h2>
            <div className="w-12 h-[1px] bg-beige-200 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {AMENITIES_PREVIEW.map((item, i) => {
              const IconC = item.icon;
              return (
                <div
                  key={i}
                  className="bg-white border border-beige-200 rounded p-6 text-center space-y-4 hover:shadow-md transition-shadow group cursor-pointer"
                  onClick={() => {
                    setCurrentPage('amenities');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <div className="w-10 h-10 rounded-full bg-beige-50 flex items-center justify-center mx-auto group-hover:bg-navy-900 transition-colors">
                    <IconC className="w-5 h-5 text-gold-500 group-hover:text-gold-300" />
                  </div>
                  <span className="text-xs font-mono block text-navy-900 uppercase tracking-widest font-medium">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. GUEST TESTIMONIALS CAROUSEL */}
      <section id="reviews-slider-section" className="py-24 bg-navy-950 text-white relative overflow-hidden">
        
        {/* Floating geometric lines */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute w-[800px] h-[800px] rounded-full border border-gold-300 -top-96 -left-96" />
          <div className="absolute w-[600px] h-[600px] rounded-full border border-gold-300 -bottom-80 -right-40" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <span className="text-gold-400 text-[11px] uppercase tracking-[0.3em] mb-6 block font-bold">
            Guest Endorsements
          </span>

          <div className="min-h-[220px] flex items-center justify-center">
            <div className="space-y-6">
              
              {/* Stars rating */}
              <div className="flex justify-center gap-1">
                {[...Array(TESTIMONIALS[activeTestimonial].stars)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 text-gold-400 fill-gold-400" />
                ))}
              </div>

              <blockquote className="text-xl sm:text-2xl font-serif font-light text-beige-100 max-w-3xl mx-auto leading-relaxed italic">
                {TESTIMONIALS[activeTestimonial].quote}
              </blockquote>

              <div className="space-y-0.5">
                <cite className="font-sans font-medium text-gold-300 not-italic block text-base">
                  {TESTIMONIALS[activeTestimonial].author}
                </cite>
                <span className="text-xs text-beige-400 font-mono uppercase tracking-widest">
                  {TESTIMONIALS[activeTestimonial].role}
                </span>
              </div>

            </div>
          </div>

          {/* Carousel Buttons */}
          <div className="flex justify-center gap-3 mt-10">
            <button
              onClick={prevTestimonial}
              className="p-2 border border-gold-300/20 rounded-full hover:bg-gold-500 hover:text-navy-950 transition-colors focus:outline-none cursor-pointer"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2 border border-gold-300/20 rounded-full hover:bg-gold-500 hover:text-navy-950 transition-colors focus:outline-none cursor-pointer"
              aria-label="Next Review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 6. READY FOR AN EXCEPTIONAL STAY ? */}
      <section id="cta-banner-section" className="py-24 relative overflow-hidden flex items-center justify-center">
        
        {/* Parallel background overlay */}
        <div className="absolute inset-0 bg-navy-950/85 z-10" />
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms Night Exterior"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none"
        />

        <div className="relative z-20 text-center text-white px-4 max-w-3xl space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-gold-300">
            Secure Your Sanctuary Today
          </span>
          <h2 className="text-3xl sm:text-5xl text-beige-50">
            Ready for an Exceptional Stay?
          </h2>
          <p className="text-sm font-sans font-light text-beige-200 max-w-lg mx-auto leading-relaxed">
            Connect immediately with our booking reception regarding exclusive packages, elite corporate discounts, and premium customized Lagos itineraries.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
            
            {/* WhatsApp CTA Link */}
            <button
              id="cta-whatsapp-link"
              onClick={triggerWhatsApp}
              className="px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-mono text-xs uppercase tracking-widest font-semibold rounded-sm transition-all duration-300 hover:scale-105 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </button>

            {/* Direct Call Link */}
            <a
              id="cta-direct-call"
              href="tel:+2348012345678"
              className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-beige-200 border border-beige-300 hover:border-white transition-all rounded-sm font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 "
            >
              <PhoneCall className="w-4 h-4 text-gold-400" />
              <span>Call Now</span>
            </a>

          </div>
        </div>
      </section>

    </div>
  );
}
