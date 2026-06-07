/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Utensils, Wine, Music, Flame, Award, ChefHat } from 'lucide-react';

export default function Dining() {
  return (
    <div className="pt-24 pb-16 space-y-0 text-navy-950 bg-beige-50">
      
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80"
          alt="The Palm Restaurant Fine Food"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-gold-400 text-[11px] uppercase tracking-[0.3em] block font-bold">
            Gastronomy & Lounges
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-light tracking-[0.06em]">
            Exquisite Fine <span className="italic">Dining</span>
          </h1>
          <div className="w-12 h-[1px] bg-beige-200 mx-auto mt-4" />
        </div>
      </section>

      {/* Intro section */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gold-400/10 border border-gold-300/30 rounded text-gold-700 font-mono text-[10px] uppercase tracking-wider">
          <ChefHat className="w-3.5 h-3.5 text-gold-500" />
          <span>Curated Culinary Artistry</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-[0.06em] text-navy-950">
          Where Nigerian Flavors Accord with <span className="italic">French Craft</span>
        </h2>
        <p className="text-sm font-sans font-light leading-relaxed text-navy-800">
          The Grand Palms gastronomy experience stands alone. Under the masterful creative direction of our award-winning executive culinary partners, our kitchens serve standard modern fusion and authentic traditional Nigerian recipes crafted with elite imported cuts and fresh local herbs harvested daily.
        </p>
      </section>

      {/* The Palm Restaurant Section */}
      <section id="dining-palm-restaurant" className="py-16 bg-white border-t border-b border-beige-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Dining details */}
            <div className="space-y-6">
              
              <div className="space-y-2">
                <span className="text-gold-500 text-[11px] uppercase tracking-[0.3em] block font-bold">
                  Cuisine Excellence
                </span>
                <h3 className="text-4xl font-serif font-light tracking-[0.06em] text-navy-950">
                  The Palm <span className="italic">Restaurant</span>
                </h3>
                <div className="w-10 h-[1px] bg-beige-200" />
              </div>

              <p className="text-sm font-sans font-light text-navy-800 leading-relaxed">
                As our primary high-ceiling fine dining sanctuary, The Palm Restaurant offers gourmet gastronomy from morning till night. Indulge in classic continental favorites or take a sensory voyage with our signature elevated Nigerian recipes.
              </p>

              {/* Bullet Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-sans font-light text-navy-800">
                <div className="flex gap-2.5">
                  <Award className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium">Nigerian Gourmet Fusion</strong>
                    <span>Experience slow-matured Lekki pepper soups, premium seafood Jollof, and gourmet suprêmes.</span>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <Flame className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium">Woodfire Grill Selections</strong>
                    <span>Prime Wagyu steak cuts charred perfectly on local cherrywood coals for superior earthy aroma.</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 font-mono text-[10px] uppercase text-navy-600 space-y-1">
                <p>Breakfast: 06:30 AM – 11:00 AM</p>
                <p>Lunch & Dinner: 12:00 PM – 11:00 PM</p>
                <p className="text-gold-600 font-semibold italic">Reservations are highly recommended for non-guests</p>
              </div>

            </div>

            {/* Dining Image with design border banner */}
            <div className="relative">
              <div className="absolute -inset-2 border border-gold-400/30 rounded translate-x-3 translate-y-3 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                alt="The Palm Restaurant Interior platings"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] object-cover rounded shadow-lg relative z-10"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Sky Lounge Bar Section */}
      <section id="dining-sky-lounge" className="py-20 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Image (lg:order-last in grid block if preferred, but let's keep standard left side for beautiful alternate flow) */}
            <div className="relative h-[400px] rounded overflow-hidden shadow-lg lg:order-last">
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
                alt="Signature Cocktails at Sky Lounge Bar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Sky Lounge Details */}
            <div className="space-y-6">
              
              <div className="space-y-2">
                <span className="text-gold-400 text-[11px] uppercase tracking-[0.3em] block font-bold">
                  Atlantic Penthouse Space
                </span>
                <h3 className="text-4xl font-serif font-light tracking-[0.06em] text-beige-50">
                  Sky Lounge <span className="italic">Bar</span>
                </h3>
                <div className="w-10 h-[1px] bg-beige-200" />
              </div>

              <p className="text-sm font-sans font-light text-beige-200 leading-relaxed">
                Soaring 12 floors higher above the Lekki shoreline, our open-air Sky Lounge Bar offers panoramic views of the Lagos lagoons and the distant Atlantic ocean. Sip on signature custom-crafted cocktails mixed with precision.
              </p>

              {/* Highlight Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-sans font-light text-beige-200">
                <div className="flex gap-2.5">
                  <Wine className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gold-300 font-medium">Bespoke Cocktail Mix</strong>
                    <span>Curated spirits infused with hibiscus, organic lemongrass, Nigerian vanilla, and fine citrus.</span>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <Music className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gold-300 font-medium">Soulful Live Melodies</strong>
                    <span>Enjoy premium weekly acoustic jazz, highlife fusion ensembles, and ambient deep house selectors.</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 font-mono text-[10px] uppercase text-beige-300 space-y-1">
                <p>Opening Hours: 04:00 PM – 02:00 AM Daily</p>
                <p>Dress Code: Smart Elegant / Avant-Garde</p>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
