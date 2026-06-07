/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TestimonialType } from '../../types';
import { Star, MessageSquareQuote, ShieldAlert, Sparkles, Building2, Ticket } from 'lucide-react';

const TESTIMONIALS_DATA: TestimonialType[] = [
  {
    id: 't-1',
    name: 'Kelechi Onyeama',
    role: 'Managing Partner',
    company: 'Capital West Africa',
    comment: 'The absolute pinnacle of refined luxury in Lekki. Our global executives commented heavily on the pristine layout, uninterrupted fiber routers, and discrete protection. Truly spectacular service in every detail.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    category: 'corporate'
  },
  {
    id: 't-2',
    name: 'Mrs. Chidinma Adeleke',
    role: 'The Bride',
    company: 'Adeleke Family Gala',
    comment: 'Holding our wedding banquet here was the best decision of our lives. The Palms Garden courtyard transitioned magically at dusk with thousands of amber fairy lights. Our 200 guests were completely pampered.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    category: 'event'
  },
  {
    id: 't-3',
    name: 'Dr. Jean-Marc Dubois',
    role: 'UNESCO Dignitary',
    company: 'International Mission',
    comment: 'Our stay was exceptional. The security layout is handled with standard professional grace, and the French-Nigerian culinary art of The Palm Restaurant represents a Michelin-caliber standard.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    category: 'guest'
  },
  {
    id: 't-4',
    name: 'Elena Rostova',
    role: 'HR lead developer',
    company: 'Stavropol Oil & Gas',
    comment: 'Fabulous hospitality integration! The Executive boardroom facilities were tech-ready, and the adjacent private lounge bar provided the ultimate relaxed networking layout after long negotiations.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    category: 'corporate'
  },
  {
    id: 't-5',
    name: 'Chidi & Funmi',
    role: 'Anniversary Couple',
    company: 'Bespoke Weekend Stay',
    comment: 'The Presidential Suite is complete heaven on earth. Watching sunset over Lekki harbor from our private penthouse outdoor deck with pre-stocked champagne represents a standard of hospitality we have never seen elsewhere.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
    category: 'guest'
  }
];

export default function Testimonials() {
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const filteredData = selectedCat === 'all'
    ? TESTIMONIALS_DATA
    : TESTIMONIALS_DATA.filter(t => t.category === selectedCat);

  const categories = [
    { id: 'all', label: 'All Reviews', icon: Sparkles },
    { id: 'guest', label: 'VIP Guests', icon: Sparkles },
    { id: 'corporate', label: 'Corporate Partners', icon: Building2 },
    { id: 'event', label: 'Event Clients', icon: Ticket }
  ];

  return (
    <div className="pt-24 pb-16 space-y-0 text-navy-950 bg-beige-50">
      
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms luxury lounge"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold-400">
            Discerning Appraisals
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif">
            Guest Testimonials
          </h1>
          <div className="w-12 h-[1px] bg-gold-400 mx-auto mt-2" />
        </div>
      </section>

      {/* Filter Menu */}
      <section className="py-8 bg-white border-b border-beige-200">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-2 flex-wrap font-mono text-[10px] sm:text-xs tracking-wider uppercase">
          {categories.map(cat => {
            const Icon = cat.icon;
            return (
              <button
                id={`review-filter-tag-${cat.id}`}
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-sm border transition-all focus:outline-none cursor-pointer flex items-center gap-1.5 ${
                  selectedCat === cat.id
                    ? 'bg-navy-950 text-gold-300 border-gold-300'
                    : 'bg-transparent text-navy-800 border-beige-300 hover:border-navy-950/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Review Cards List */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredData.map(item => (
              <div
                id={`testimonial-card-${item.id}`}
                key={item.id}
                className="bg-white border border-beige-200/60 rounded p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6 relative"
              >
                {/* Visual quote accent mark */}
                <MessageSquareQuote className="absolute top-6 right-6 w-12 h-12 text-gold-500/10" />

                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 text-gold-400 fill-gold-400" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-sm font-sans font-light leading-relaxed text-navy-805 italic">
                    {item.comment}
                  </p>
                </div>

                {/* Foot User section */}
                <div className="flex items-center gap-3 border-t border-beige-100 pt-4">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-gold-400/20"
                  />
                  <div>
                    <cite className="font-sans font-medium text-navy-950 not-italic block text-sm">
                      {item.name}
                    </cite>
                    <span className="text-[10px] text-navy-500 font-mono uppercase tracking-wider block">
                      {item.role} {item.company ? `– ${item.company}` : ''}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
