/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GalleryItem } from '../../types';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-ext-1',
    category: 'exterior',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    title: 'The Grand Palms Exterior',
    description: 'Cinematic night view of our premier Admiralty Crescent entrance.'
  },
  {
    id: 'g-room-1',
    category: 'rooms',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    title: 'Presidential Suite Master Chamber',
    description: 'Sophisticated custom detailing and panoramic Lekki peninsula skyline backdrop.'
  },
  {
    id: 'g-pool-1',
    category: 'pool',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
    title: 'Infinity Sky Pool',
    description: 'Overlooking ocean landscapes with relaxing lounge sunbeds.'
  },
  {
    id: 'g-rest-1',
    category: 'restaurant',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    title: 'The Palm Gourmet Plates',
    description: 'Premium curated presentation of French-matured African fusion Jollof.'
  },
  {
    id: 'g-spa-1',
    category: 'spa',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    title: 'Reflective Spa Haven',
    description: 'Therapeutic body treatment room featuring aromatic oils and hot volcanic rocks.'
  },
  {
    id: 'g-event-1',
    category: 'events',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    title: 'Sovereign Conference Assembly',
    description: 'Elite corporate board layout with smart digital infrastructure.'
  },
  {
    id: 'g-room-2',
    category: 'rooms',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
    title: 'Standard Executive Room',
    description: 'Classic Portuguese lime detailing paired with custom mahogany dimensions.'
  },
  {
    id: 'g-rest-2',
    category: 'restaurant',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
    title: 'Sky Lounge Cocktail bar',
    description: 'Sparing custom bitters pouring over clear-carved geometric cubes.'
  },
  {
    id: 'g-pool-2',
    category: 'pool',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    title: 'Private Lagoon Sun deck',
    description: 'Sunset gazers lounging at our premium poolside layout.'
  },
  {
    id: 'g-custom-1',
    category: 'exterior',
    image: 'https://media.istockphoto.com/id/2057973065/photo/welcome-to-our-hotel.jpg?s=612x612&w=0&k=20&c=SUUhvbHY5O41Fl7s7arXo6QbOsGz0r9QSlW650x7F9c=',
    title: 'The Reception & Lobby Lounge',
    description: 'Our luxurious concierge greeting desk, offering 24-hour elite traveler assistance.'
  },
  {
    id: 'g-custom-2',
    category: 'restaurant',
    image: 'https://lesroches.edu/wp-content/uploads/2024/07/GettyImages-1169550621-e1720619046842.jpg',
    title: 'The Atrium Dining Chamber',
    description: 'A glass-framed culinary court serving authentic fine Nigerian flavors paired with French culinary craft.'
  },
  {
    id: 'g-custom-3',
    category: 'rooms',
    image: 'https://26606987.fs1.hubspotusercontent-eu1.net/hubfs/26606987/Imported_Blog_Media/this-way-please-your-hotel-rooms-are-ready-2025-06-30-23-50-25-utc-1.jpg',
    title: 'Bespoke In-Suite Welcome Concierge',
    description: 'Personalized premium bellboy escort services directly into your premium Lekki escape.'
  }
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterCategories = [
    { id: 'all', label: 'All Sights' },
    { id: 'exterior', label: 'Exterior' },
    { id: 'rooms', label: 'Suites & Rooms' },
    { id: 'restaurant', label: 'Gastronomy' },
    { id: 'pool', label: 'Ocean Pool' },
    { id: 'spa', label: 'Luxury Spa' },
    { id: 'events', label: 'Conferences' }
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const openLightbox = (id: string) => {
    const idx = GALLERY_ITEMS.findIndex(item => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <div className="pt-24 pb-16 space-y-0 text-navy-950 bg-beige-50">
      
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms Outdoor Scenery"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-gold-400 text-[11px] uppercase tracking-[0.3em] block font-bold font-mono">
            Aesthetic Chronicles
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-light tracking-[0.06em]">
            The Luxury <span className="italic">Gallery</span>
          </h1>
          <div className="w-12 h-[1px] bg-beige-200 mx-auto mt-4" />
        </div>
      </section>

      {/* Category Selection Tab Menu */}
      <section className="py-6 bg-beige-50 border-b border-beige-200">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-2 sm:gap-6 flex-wrap font-mono text-[10px] sm:text-xs uppercase tracking-wider">
          {filterCategories.map(cat => (
            <button
              id={`filter-cat-${cat.id}`}
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 border-b-2 transition-all focus:outline-none cursor-pointer ${
                activeCategory === cat.id
                  ? 'border-gold-500 text-gold-500 font-bold'
                  : 'border-transparent text-navy-900 hover:text-gold-500/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Photo Matrix Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map(item => (
              <div
                id={`gallery-item-block-${item.id}`}
                key={item.id}
                onClick={() => openLightbox(item.id)}
                className="break-inside-avoid bg-white border border-beige-200 rounded overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer relative"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  
                  {/* Hover mask */}
                  <div className="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center p-4 space-y-2 text-white">
                      <Maximize2 className="w-6 h-6 text-gold-300 mx-auto mb-2 animate-bounce" />
                      <h3 className="font-serif text-lg text-beige-50">
                        {item.title}
                      </h3>
                      <p className="text-[11px] font-mono uppercase tracking-widest text-gold-400">
                        {item.category}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Modal Dialogue */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-navy-950/95 backdrop-blur-md flex items-center justify-center p-4">
          
          {/* Close trigger */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 text-beige-200 hover:text-gold-300 transition-all focus:outline-none z-[110] cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-7 h-7" />
          </button>

          {/* Nav arrows */}
          <button
            onClick={prevLightbox}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-navy-900/40 text-beige-200 hover:text-gold-300 z-50 focus:outline-none cursor-pointer"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={nextLightbox}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-navy-900/40 text-beige-200 hover:text-gold-300 z-50 focus:outline-none cursor-pointer"
            aria-label="Next Image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Lightbox Content Container */}
          <div className="relative max-w-4xl w-full flex flex-col justify-center items-center text-center space-y-4">
            <img
              src={GALLERY_ITEMS[lightboxIndex].image}
              alt={GALLERY_ITEMS[lightboxIndex].title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto max-w-full rounded shadow-2xl object-contain border border-gold-300/10"
            />
            
            <div className="space-y-1 text-white">
              <h3 className="font-serif text-xl sm:text-2xl text-beige-100">
                {GALLERY_ITEMS[lightboxIndex].title}
              </h3>
              <p className="text-xs sm:text-sm font-sans font-light text-beige-300">
                {GALLERY_ITEMS[lightboxIndex].description}
              </p>
              <div className="pt-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 bg-gold-400/10 border border-gold-400/20 px-2.5 py-1 rounded">
                  {GALLERY_ITEMS[lightboxIndex].category}
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
