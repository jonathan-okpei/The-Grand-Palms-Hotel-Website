/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, PhoneCall, Sparkles } from 'lucide-react';
import { ContactFormData } from '../../types';

export default function Contact() {
  const [formData, setFormData] = useState<Partial<ContactFormData>>({
    fullName: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate luxury response
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="pt-24 pb-16 space-y-0 text-navy-950 bg-beige-50">
      
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms Night Exterior"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-gold-400 text-[11px] uppercase tracking-[0.3em] block font-bold font-mono">
            Converse & Locate
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-light tracking-[0.06em]">
            Contact & <span className="italic">Location</span>
          </h1>
          <div className="w-12 h-[1px] bg-beige-200 mx-auto mt-4" />
        </div>
      </section>

      {/* Main Grid Contact layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Box: Info cards and Embedded Map (lg:col-span-5) */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-2">
                <span className="text-gold-500 text-[11px] uppercase tracking-[0.3em] block font-bold font-mono">
                  Concierge Desks
                </span>
                <h2 className="text-3xl font-serif font-light tracking-[0.06em] text-navy-950">
                  The Sanctuary <span className="italic">Address</span>
                </h2>
                <div className="w-10 h-[1px] bg-beige-200" />
              </div>

              {/* Direct addresses */}
              <div className="space-y-4">
                
                <div className="bg-white border border-beige-200 p-5 rounded flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider block font-semibold text-navy-900 mb-1">
                      Our Location
                    </span>
                    <p className="text-sm font-sans font-light text-navy-800">
                      12 Admiralty Crescent, Lekki Phase 1,<br />
                      Lagos, Nigeria
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-beige-200 p-5 rounded flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider block font-semibold text-navy-900 mb-1">
                      Direct Hotlines
                    </span>
                    <a href="tel:+2348012345678" className="text-sm font-sans font-light text-navy-850 hover:text-gold-600 transition-colors block">
                      +234 (0) 801 234 5678 (Reservations)
                    </a>
                    <a href="tel:+2348012345679" className="text-sm font-sans font-light text-navy-850 hover:text-gold-600 transition-colors block">
                      +234 (0) 801 234 5679 (Concierge Front Desk)
                    </a>
                  </div>
                </div>

                <div className="bg-white border border-beige-200 p-5 rounded flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider block font-semibold text-navy-900 mb-1">
                      Electronic Mail
                    </span>
                    <a href="mailto:reservations@grandpalmshotel.com" className="text-sm font-sans font-light text-navy-850 hover:text-gold-600 transition-all block">
                      reservations@grandpalmshotel.com
                    </a>
                    <a href="mailto:events@grandpalmshotel.com" className="text-sm font-sans font-light text-navy-850 hover:text-gold-600 transition-all block">
                      events@grandpalmshotel.com
                    </a>
                  </div>
                </div>

              </div>

              {/* Embedded Google Map */}
              <div id="google-mapping-box" className="h-[280px] rounded overflow-hidden shadow-sm border border-beige-200 relative group">
                <iframe
                  id="google-maps"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://maps.google.com/maps?width=100%25&amp;height=300&amp;hl=en&amp;q=12%20Admiralty%20Way,%20Lekki%20Phase%20I,%20Lagos,%20Nigeria+(The%20Grand%20Palms%20Hotel)&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                  referrerPolicy="no-referrer"
                  className="filter grayscale saturate-150 border-0"
                  title="The Grand Palms Lekki Location Map"
                />
              </div>

            </div>

            {/* Right Box: Online Inquiry Form (lg:col-span-7) */}
            <div className="lg:col-span-7 bg-white p-8 rounded-lg border border-beige-200/50 shadow-sm relative overflow-hidden">
              <div className="space-y-6">
                
                <div>
                  <h3 className="font-serif text-2xl text-navy-950 mb-1">
                    Send Online Message
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-widest text-gold-600">
                    Verified guest response within 2 hours
                  </p>
                </div>

                {success ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="flex justify-center">
                      <CheckCircle2 className="w-14 h-14 text-emerald-500 stroke-1" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-xl text-navy-905">
                        Message Sent Successfully
                      </h4>
                      <p className="text-xs font-mono uppercase text-gold-600">
                        Priority Status Confirmed
                      </p>
                    </div>
                    <p className="text-sm font-sans font-light text-navy-800 max-w-sm mx-auto leading-relaxed">
                      Thank you. Your message has been forwarded and registered on our guest relation director boards. We will respond back directly via your electronic email.
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="px-5 py-2.5 bg-navy-950 text-gold-300 font-mono text-xs uppercase tracking-wider rounded-sm hover:text-white transition-colors cursor-pointer"
                    >
                      Write new message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1">
                        <label className="text-[11px] uppercase tracking-wider font-mono text-navy-600 block">
                          Your Full Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Kolawole Adeleke"
                          className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] uppercase tracking-wider font-mono text-navy-600 block">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="adeleke@example.com"
                          className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1">
                        <label className="text-[11px] uppercase tracking-wider font-mono text-navy-600 block">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+234 803 123 4567"
                          className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] uppercase tracking-wider font-mono text-navy-600 block">
                          Inquiry Nature
                        </label>
                        <select
                          className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        >
                          <option>General Inquiry</option>
                          <option>Corporate Partnership</option>
                          <option>Wedding & Reception Hosting</option>
                          <option>Press & Media Relations</option>
                        </select>
                      </div>

                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] uppercase tracking-wider font-mono text-navy-600 block">
                        Your Detailed Message
                      </label>
                      <textarea
                        rows={5}
                        required
                        placeholder="Tell us about your upcoming plans, suite requests, or event dates..."
                        className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 bg-navy-950 text-gold-300 hover:text-white border border-gold-300/40 hover:bg-navy-900 font-mono text-xs uppercase tracking-widest rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-gold-300 border-t-transparent rounded-full animate-spin"></div>
                            <span>Dispatching...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Submit Message</span>
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
