/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, ShieldCheck, HeartHandshake, Compass } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 pb-16 space-y-0">
      
      {/* Page Header banner */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms lobby"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-gold-400 text-[11px] uppercase tracking-[0.3em] block font-bold">
            Our Story & Legacy
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-light tracking-[0.06em]">
            About The <span className="italic">Grand Palms</span>
          </h1>
          <div className="w-12 h-[1px] bg-beige-200 mx-auto mt-4" />
        </div>
      </section>

      {/* Hotel story section - Alternating layout */}
      <section className="py-20 bg-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Story text */}
            <div className="space-y-6">
              <span className="text-gold-500 text-[11px] uppercase tracking-[0.3em] block font-bold">
                Since 2018
              </span>
              <h2 className="text-4xl font-serif font-light tracking-[0.06em] text-navy-950 leading-tight">
                Embodying Luxury in <span className="italic">West Africa</span>
              </h2>
              <p className="text-sm font-sans font-light text-navy-800 leading-relaxed">
                Founded with a dynamic vision to establish an unprecedented haven of luxury hospitality, The Grand Palms Hotel has quickly elevated to represent the pinnacle of elegance in Lekki Phase 1, Lagos. 
              </p>
              <p className="text-sm font-sans font-light text-navy-800 leading-relaxed">
                Our architecture brings together sleek, modern tropical minimalism with rich warm tones, offering travelers, executives, and international dignitaries a completely serene and protected retreat from the bustling energy of corporate Lagos.
              </p>
              <p className="text-sm font-sans font-light text-navy-800 leading-relaxed">
                Every material used—from premium hand-carved Portuguese limestone to imported premium fabrics and localized custom West African mahogany panels—was curated carefully to create a balanced sensory experience of home-like warmth and 5-star grandeur.
              </p>
            </div>

            {/* Story Image container */}
            <div className="relative">
              <div className="absolute -inset-2 border border-gold-400/30 rounded translate-x-3 translate-y-3 pointer-events-none" />
              <img
                src="https://media.istockphoto.com/id/2057973065/photo/welcome-to-our-hotel.jpg?s=612x612&w=0&k=20&c=SUUhvbHY5O41Fl7s7arXo6QbOsGz0r9QSlW650x7F9c="
                alt="Bespoke luxury hospitality detail"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] object-cover rounded shadow-lg relative z-10"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision cards */}
      <section className="py-20 bg-beige-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Mission block */}
            <div className="bg-white border border-beige-200 p-8 rounded-sm shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-full bg-gold-400/10 flex items-center justify-center">
                <Compass className="w-5 h-5 text-gold-600" />
              </div>
              <h3 className="font-serif text-2xl text-navy-950">
                Our Dedicated Mission
              </h3>
              <p className="text-sm font-sans font-light leading-relaxed text-navy-800">
                To offer guests a premier bespoke hospitality experience, combining standard modern security, private luxury, and the warm energetic soul of Lagos with personalized premium services.
              </p>
            </div>

            {/* Vision block */}
            <div className="bg-white border border-beige-200 p-8 rounded-sm shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-full bg-gold-400/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-gold-600 fill-gold-600" />
              </div>
              <h3 className="font-serif text-2xl text-navy-950">
                Our Core Vision
              </h3>
              <p className="text-sm font-sans font-light leading-relaxed text-navy-800">
                To remain recognized as the premier boutique destination of choice in West Africa, inspiring memorable encounters by adhering strictly to excellence in detail, discretion, and creative hospitality.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Commitment to Excellence & Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Philosophy Gallery collage */}
            <div className="relative h-[440px] hidden md:flex items-center justify-center">
              <img
                src="https://lesroches.edu/wp-content/uploads/2024/07/GettyImages-1169550621-e1720619046842.jpg"
                alt="Luxury Dining Lounge"
                referrerPolicy="no-referrer"
                className="absolute w-72 h-80 object-cover rounded shadow-md left-4 top-4 z-10 border-4 border-white"
              />
              <img
                src="https://26606987.fs1.hubspotusercontent-eu1.net/hubfs/26606987/Imported_Blog_Media/this-way-please-your-hotel-rooms-are-ready-2025-06-30-23-50-25-utc-1.jpg"
                alt="Luxury Chamber Arrival Service"
                referrerPolicy="no-referrer"
                className="absolute w-72 h-80 object-cover rounded shadow-md right-4 bottom-4 z-20 border-4 border-white"
              />
            </div>

            {/* Philosophy text */}
            <div className="space-y-6">
              <span className="text-gold-500 text-[11px] uppercase tracking-[0.3em] block font-bold">
                The Philosophy
              </span>
              <h2 className="text-4xl font-serif font-light tracking-[0.06em] text-navy-950 leading-tight">
                Personal Discretion <span className="italic">& Grandeur</span>
              </h2>
              <div className="w-10 h-[1px] bg-beige-200" />
              <p className="text-sm font-sans font-light text-navy-800 leading-relaxed">
                At The Grand Palms, we recognize that true luxury lies in absolute discretion and complete convenience. This is why we uphold strict privacy standards across all hotel zones.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                
                <div className="flex gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider block font-semibold text-navy-900">
                      Elite Security
                    </span>
                    <span className="text-xs text-navy-700 font-light">
                      Professional personal shielding and secure gated entry policies.
                    </span>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <HeartHandshake className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider block font-semibold text-navy-900">
                      Authentic Vibe
                    </span>
                    <span className="text-xs text-navy-700 font-light">
                      Curating cultural warmth, local design hints, and premium respect.
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
