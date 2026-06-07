/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId } from '../../types';
import { Calendar, Users, Award, ShieldCheck, GlassWater, Landmark } from 'lucide-react';

interface EventsProps {
  onOpenBooking: () => void;
}

export default function Events({ onOpenBooking }: EventsProps) {
  
  const EVENT_SPACES = [
    {
      title: 'Our Sovereign Conference Hall',
      capacity: 'Up to 300 guests seated',
      bestFor: 'Corporate retreats, keynotes, panel discussions, and tech launches.',
      desc: 'Our expansive Sovereign Hall combines premium acoustic management with high-definition digital smart boards and high-lumens projection packages. Supports multiple configuration layouts from professional theater seating to open workshop styles.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
      specs: ['Built-in multi-channel sound systems', 'Secure translation booths', 'Isolated fiber-optic sub-channel', 'Pre-function private cocktail lounge space']
    },
    {
      title: 'The Palms Gala Ballroom & Courtyard',
      capacity: 'Up to 200 guests seated',
      bestFor: 'Luxury weddings, elegant social banquets, art gallery exhibitions, and family networks.',
      desc: 'An breathtaking, premium hall leading out directly into our tropical palm garden courtyard. Illuminated with majestic crystal chandeliers and ambient smart lighting arrays, it creates an unforgettable background for fine celebrations.',
      image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=800&q=80',
      specs: ['Stunning outdoor tropical garden extension', 'Master bridal changing studio suite', 'Dedicated banquet plating kitchen team', 'Acoustic staging setups for live symphony / bands']
    }
  ];

  return (
    <div className="pt-24 pb-16 space-y-0 text-navy-950 bg-beige-50">
      
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms Ballroom Events"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold-400">
            Meetings & Galas
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif">
            Conferences & Events
          </h1>
          <div className="w-12 h-[1px] bg-gold-400 mx-auto mt-2" />
        </div>
      </section>

      {/* Intro section */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gold-400/10 border border-gold-300/30 rounded text-gold-700 font-mono text-[10px] uppercase tracking-wider">
          <Landmark className="w-4 h-4 text-gold-500" />
          <span>Premier Landmark Gatherings</span>
        </div>
        <h2 className="text-2xl sm:text-4xl">
          Crafting Unforgettable Milestone Occasions
        </h2>
        <p className="text-sm font-sans font-light leading-relaxed text-navy-800">
          Whether you are holding a global shareholder summit or committing to a private family wedding reception, our state-of-the-art Lekki events spaces lay the perfect premium foundation. Our in-house planners handle digital mechanics, tailored culinary catering, and elite guest logistics with complete precision.
        </p>
      </section>

      {/* Spaces showcase - alternating list */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {EVENT_SPACES.map((space, idx) => {
            const isAlt = idx % 2 === 1;
            return (
              <div
                key={idx}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Image block */}
                <div className={`relative h-[320px] sm:h-[400px] rounded overflow-hidden shadow-lg lg:col-span-6 ${
                  isAlt ? 'lg:order-last' : ''
                }`}>
                  <img
                    src={space.image}
                    alt={space.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 bg-navy-950/90 text-gold-300 px-4 py-1.5 rounded font-mono text-xs uppercase tracking-wider border border-gold-400/20">
                    {space.capacity}
                  </div>
                </div>

                {/* Details block */}
                <div className="space-y-6 lg:col-span-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold-600 block">
                      Featured Space
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif">
                      {space.title}
                    </h3>
                    <div className="w-10 h-[1px] bg-gold-500" />
                  </div>

                  <p className="text-sm font-mono text-gold-800 uppercase tracking-wider">
                    Best For: {space.bestFor}
                  </p>

                  <p className="text-sm font-sans font-light text-navy-800 leading-relaxed">
                    {space.desc}
                  </p>

                  <div className="space-y-2 border-t border-beige-200 pt-4">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-navy-900 font-semibold block">
                      Amenities & Features Included
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans font-light text-navy-800">
                      {space.specs.map((item, idX) => (
                        <li key={idX} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      id={`events-inquire-btn-${idx}`}
                      onClick={onOpenBooking}
                      className="px-6 py-3 bg-navy-950 text-gold-300 hover:text-white border border-gold-300/40 hover:bg-navy-900 font-mono text-xs uppercase tracking-widest rounded-sm transition-all text-center cursor-pointer"
                    >
                      Inquire About Event Space
                    </button>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* Corporate support details */}
      <section className="py-20 bg-beige-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-serif text-navy-900">
              Technical Excellence & Hospitality Integration
            </h2>
            <div className="w-10 h-[1px] bg-gold-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <div className="bg-white p-6 rounded border border-beige-200">
              <ShieldCheck className="w-8 h-8 text-gold-500 mx-auto mb-4" />
              <span className="font-mono text-xs uppercase tracking-wider block font-semibold text-navy-900 mb-2">
                Unmatched Secrecy
              </span>
              <p className="text-xs text-navy-800 font-sans font-light">
                Sound-proof meeting walls and professional network filtering to secure intellectual discussions.
              </p>
            </div>

            <div className="bg-white p-6 rounded border border-beige-200">
              <GlassWater className="w-8 h-8 text-gold-500 mx-auto mb-4" />
              <span className="font-mono text-xs uppercase tracking-wider block font-semibold text-navy-900 mb-2">
                Gastronomy Integration
              </span>
              <p className="text-xs text-navy-800 font-sans font-light">
                Custom break coffee arrays, gourmet buffet lines, and VIP cocktails coordinated by Executive Master Chefs.
              </p>
            </div>

            <div className="bg-white p-6 rounded border border-beige-200">
              <Calendar className="w-8 h-8 text-gold-500 mx-auto mb-4" />
              <span className="font-mono text-xs uppercase tracking-wider block font-semibold text-navy-900 mb-2">
                Dedicated Event Leads
              </span>
              <p className="text-xs text-navy-800 font-sans font-light">
                One point contact planner assigned immediately to review scheduling, setups, and post-activities.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
