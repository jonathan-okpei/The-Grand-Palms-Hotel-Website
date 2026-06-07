/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Waves, Sparkles, Dumbbell, Briefcase, Wifi, Coffee, HelpCircle, ShieldAlert } from 'lucide-react';

export default function Amenities() {
  
  const AMENITY_LIST = [
    {
      icon: Waves,
      title: 'Ocean-Facing Infinity Pool',
      desc: 'Our expansive main infinity pool features clean, temperature-managed fresh waters overlooking the Lekki skyline. Plush private relaxation cabins, oversized Egyptian dry towels, and dynamic pool butler services are fully available for maximum comfort.',
      image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Sparkles,
      title: 'The Palms Luxury Spa',
      desc: 'Our tranquil wellness temple offers professional therapeutic body treatments, volcanic hot stone therapies, traditional Swedish deep relaxation treatments, and anti-aging cell wraps using organic luxury oils and botanical treatments.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Dumbbell,
      title: 'State-of-the-Art Fitness Center',
      desc: 'Equipped with the newest Technogym cardio machines, functional strength systems, and professional free-weight racks. Complimentary chilled oxygenated water, clean fruit boxes, and scheduling for certified personal physical coaches.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Briefcase,
      title: 'VIP Business Executive Lounge',
      desc: 'An secure, tech-ready professional sanctuary featuring high-speed digital screens, silent collaborative work spots, teleconferencing rooms, and all-day selections of premium gourmet snacks and mocktails.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Wifi,
      title: 'Ultra-Fast Fiber Optics',
      desc: 'Uncapped gigabit fiber broadband flows entirely across all suite spaces, meeting layouts, pool docks, and garden trails. Perfect for video conferencing, high-definition streaming, or trading on standard secure VPN tunnels.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Coffee,
      title: '24-Hour Room Bar & Service',
      desc: 'Enjoy restaurant-quality hot entries delivered privately inside your room at any hour of the night. From late-night Jollof bowls to freshly ground espresso or custom desserts, our on-call chefs maintain speed and premium heat.',
      image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="pt-24 pb-16 space-y-0 text-navy-950 bg-beige-50">
      
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms Pool and Leisure"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold-400">
            Comfort & Relaxation
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif">
            World-Class Amenities
          </h1>
          <div className="w-12 h-[1px] bg-gold-400 mx-auto mt-2" />
        </div>
      </section>

      {/* Grid of full blocks */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {AMENITY_LIST.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded border border-beige-200/60 overflow-hidden flex flex-col hover:shadow-lg transition-transform duration-300 group"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-navy-950/80 text-gold-300 flex items-center justify-center border border-gold-400/20 backdrop-blur">
                      <IconComp className="w-5 h-5 text-gold-400" />
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex-grow space-y-3">
                    <h3 className="font-serif text-xl text-navy-950 group-hover:text-gold-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-sans font-light text-navy-800 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Diplomatic Concierge Spot */}
      <section className="py-20 bg-navy-950 text-white border-t border-b border-gold-400/10">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <HelpCircle className="w-12 h-12 text-gold-400 stroke-1 mx-auto" />
          <h2 className="text-3xl font-serif text-beige-100">
            Bespoke Concierge & Lekki Escort Services
          </h2>
          <p className="text-sm font-sans font-light text-beige-300 max-w-2xl mx-auto leading-relaxed">
            Need discrete personal security? Private yacht reservations across the Lagos creeks? Priority VIP tickets to exclusive art gallerists and Lagos fashion events? Our master-certified concierge partners are on call to fulfill specialized guest lifestyle requests seamlessly.
          </p>
          <div className="pt-2 font-mono text-xs text-gold-300">
            Dial Ext. 000 from suites or email: <a href="mailto:concierge@grandpalmshotel.com" className="underline hover:text-white">concierge@grandpalmshotel.com</a>
          </div>
        </div>
      </section>

    </div>
  );
}
