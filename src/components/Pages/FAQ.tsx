/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Landmark, ShieldCheck } from 'lucide-react';
import { FAQType } from '../../types';

const FAQ_DATA: FAQType[] = [
  {
    question: 'What time is check-in and check-out?',
    answer: 'Standard check-in matches 2:00 PM (14:00) and check-out is strictly scheduled for 12:00 PM (noon). Early greetings or extended times can be co-arranged with our front desk services, subject to suite reservation statuses.',
    category: 'stay'
  },
  {
    question: 'Do you offer airport pickup?',
    answer: 'Yes. The Grand Palms provides private luxury airport transfers to and from Murtala Muhammed International Airport (LOS). Executive Suites and Presidential Residences receive complimentary dual transfers, while Standard and Deluxe rooms can add this luxury service upon inquiry.',
    category: 'leisure'
  },
  {
    question: 'Is breakfast included?',
    answer: 'Yes. Every reserved room and suite includes daily access to our elite breakfast buffet served at The Palm Restaurant starting from 06:30 AM to 11:00 AM, featuring standard Western, French bakeries, and traditional Nigerian options.',
    category: 'dining'
  },
  {
    question: 'Is Wi-Fi free?',
    answer: 'Yes. Uncapped premium fiber broadband Wi-Fi flows entirely across all hotel coordinates, including suite spaces, pool decks, and meeting salas. There are zero added tolls or caps.',
    category: 'stay'
  },
  {
    question: 'Do you host events and conferences?',
    answer: 'Absolutely. We host gorgeous corporate conferences, product launches, board retreats, weddings, and private banquets in our Sovereign Conference Hall and Palms Gala Courtyard.',
    category: 'events'
  },
  {
    question: 'Is the conference hall available for booking by external organizations?',
    answer: 'Yes. Our Sovereign Hall is fully rentable by corporate agencies, cultural designers, and public speakers. Event packages include high-lumens projector setups, coffee assortments, and fully custom catering programs managed by our Chefs.',
    category: 'events'
  },
  {
    question: 'Do you offer room service?',
    answer: 'Yes. Restaurant-quality hot entries, signature mocktails, and fresh bakeries can be ordered from our on-call kitchen staff 24 hours a day via your suite master tablet or by calling Ext. 041.',
    category: 'stay'
  },
  {
    question: 'How can I contact the hotel?',
    answer: 'You can contact our reservations reception directly via email at reservations@grandpalmshotel.com, via click-to-call dialing +234 801 234 5678, or instantly on WhatsApp using our site-wide floating badge.',
    category: 'stay'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="pt-24 pb-16 space-y-0 text-navy-950 bg-beige-50">
      
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms Outdoor night"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold-400">
            Hotel Regulations
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif">
            Frequently Asked Questions
          </h1>
          <div className="w-12 h-[1px] bg-gold-400 mx-auto mt-2" />
        </div>
      </section>

      {/* Main Accordion block */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12 space-y-3">
            <HelpCircle className="w-10 h-10 text-gold-500 stroke-1 mx-auto" />
            <h2 className="text-2xl sm:text-3xl font-serif">
              Answers Regarding Luxury Comfort
            </h2>
            <p className="text-xs sm:text-sm font-sans font-light text-navy-800 leading-relaxed">
              Find standard details about checking programs, business routers, security, and dining services below.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  id={`faq-item-${idx}`}
                  key={idx}
                  className="bg-white border border-beige-200 rounded overflow-hidden shadow-sm transition-all"
                >
                  
                  {/* Question header */}
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center transition-colors hover:bg-beige-50 focus:outline-none cursor-pointer"
                  >
                    <span className="font-serif text-base sm:text-lg text-navy-950 font-medium pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-gold-600 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`} />
                  </button>

                  {/* Collapsible answer */}
                  <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[300px] border-t border-beige-100' : 'max-h-0'
                  }`}>
                    <div className="p-6 text-sm font-sans font-light leading-relaxed text-navy-800 bg-beige-50/50">
                      {faq.answer}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Unresolved guidelines reassure */}
      <section className="bg-navy-950 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 flex flex-col items-center">
          <Landmark className="w-8 h-8 text-gold-400 stroke-1" />
          <h3 className="font-serif text-lg text-beige-100">
            Still Have Special Diplomatic Requirements?
          </h3>
          <p className="text-xs font-sans font-light text-beige-300 max-w-xl">
            Our guest experience directors specialize in securing private floor layouts, special food requirements, secure parking arrangements, and multi-car escort services across Lagos.
          </p>
        </div>
      </section>

    </div>
  );
}
