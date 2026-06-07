/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Calendar, User, Phone, Mail, FileText, CheckCircle2 } from 'lucide-react';
import { ContactFormData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoomId?: string;
}

export default function BookingModal({ isOpen, onClose, selectedRoomId = 'standard' }: BookingModalProps) {
  const [formData, setFormData] = useState<Partial<ContactFormData>>({
    fullName: '',
    email: '',
    phone: '',
    subject: 'Suite Reservation Request',
    roomPreference: selectedRoomId,
    checkIn: '',
    checkOut: '',
    guestsCount: '1 Guest',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate premium luxury booking response
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      const code = 'GPH-' + Math.floor(100000 + Math.random() * 900000);
      setConfirmationCode(code);
    }, 1500);
  };

  const roomOptions = [
    { value: 'standard', label: 'Standard Room ($250/night)' },
    { value: 'deluxe', label: 'Deluxe Room ($400/night)' },
    { value: 'executive', label: 'Executive Suite ($750/night)' },
    { value: 'presidential', label: 'Presidential Suite ($1,500/night)' },
  ];

  const handleWhatsAppRedirect = () => {
    const textMsg = `Hello, I would like to inquire about staying at The Grand Palms Hotel. (Ref Code: ${confirmationCode}, Room: ${formData.roomPreference}, Name: ${formData.fullName})`;
    const encodedText = encodeURIComponent(textMsg);
    window.open(`https://wa.me/2348012345678?text=${encodedText}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <div className="absolute inset-0 bg-navy-950/85 backdrop-blur-md" onClick={onClose} />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-beige-50 rounded shadow-2xl border border-gold-300/40 overflow-hidden z-10 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-navy-950 px-6 py-5 border-b border-gold-300/20 flex justify-between items-center shrink-0">
          <div>
            <span className="font-serif text-xl sm:text-2xl text-gold-300 block">
              Reservation Inquiry
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-beige-300">
              The Grand Palms Luxury Retreatery
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-beige-300 hover:text-gold-300 transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5.5 h-5.5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 overflow-y-auto">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <p className="text-sm font-sans font-light text-navy-800 leading-relaxed">
                Thank you for choosing The Grand Palms Hotel Lekki. Please submit your desired itinerary below, and our dedicated concierge concierge team will contact you within 2 hours to confirm details.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Full name */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                    Full Guest Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-gold-600/50" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kolawole Adeleke"
                      className="w-full pl-9 pr-4 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 text-sm"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gold-600/50" />
                    <input
                      type="email"
                      required
                      placeholder="adeleke@example.com"
                      className="w-full pl-9 pr-4 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 text-sm"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                    Contact Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-gold-600/50" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +234 803 123 4567"
                      className="w-full pl-9 pr-4 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 text-sm"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                {/* Room Category Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                    Preferred Sanctuary
                  </label>
                  <select
                    className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                    value={formData.roomPreference}
                    onChange={(e) => setFormData({ ...formData, roomPreference: e.target.value })}
                  >
                    {roomOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Check In Date */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                    Check-In Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-gold-600/50" />
                    <input
                      type="date"
                      required
                      className="w-full pl-9 pr-4 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 text-sm"
                      value={formData.checkIn}
                      onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    />
                  </div>
                </div>

                {/* Check Out Date */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                    Check-Out Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-gold-600/50" />
                    <input
                      type="date"
                      required
                      className="w-full pl-9 pr-4 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 text-sm"
                      value={formData.checkOut}
                      onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    />
                  </div>
                </div>

                {/* Guest Head Count */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                    Guests Count
                  </label>
                  <select
                    className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                    value={formData.guestsCount}
                    onChange={(e) => setFormData({ ...formData, guestsCount: e.target.value })}
                  >
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                    <option>5+ Guests</option>
                  </select>
                </div>

                {/* Event or Special Request */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                    Request Nature
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                    placeholder="e.g. VIP VIP Airport pickup requested"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

              </div>

              {/* Special Requests textarea */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider font-mono text-navy-600 block">
                  Additional Notes & Special Requirements
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-sm border border-beige-300 bg-white text-navy-900 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                  placeholder="Tell us about special food dietary plans, bed system setups, airport flight codes, or any other amenities you wish us to prepare."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              {/* Submit panel */}
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 border border-beige-300 hover:bg-beige-100 text-navy-800 font-mono text-xs uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-navy-950 text-gold-300 hover:text-white border border-gold-300/40 hover:bg-navy-900 font-mono text-xs uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gold-300 border-t-transparent rounded-full animate-spin"></div>
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <span>Submit Inquiry</span>
                  )}
                </button>
              </div>

            </form>
          ) : (
            <div className="text-center py-8 space-y-6">
              <div className="flex justify-center">
                <CheckCircle2 className="w-16 h-16 text-gold-500 stroke-1 animate-bounce" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-navy-950">
                  Request Received
                </h3>
                <p className="text-xs font-mono uppercase tracking-widest text-gold-600">
                  REF NO: <span className="font-semibold text-navy-900">{confirmationCode}</span>
                </p>
              </div>

              <p className="text-sm font-sans font-light text-navy-800 leading-relaxed max-w-md mx-auto">
                Thank you, <strong>{formData.fullName}</strong>. Your luxury suite inquiry holds priority status. Our Lekki guest experience team is preparing custom solutions for check-in: <strong>{formData.checkIn}</strong>.
              </p>

              <div className="bg-beige-100 border border-gold-300/20 p-4 rounded max-w-md mx-auto space-y-3">
                <span className="text-xs uppercase tracking-wider font-mono text-gold-800 block font-semibold">
                  Fast-Track via WhatsApp
                </span>
                <p className="text-xs text-navy-700">
                  Alternatively, you can instantly forward this reservation inquiry code over WhatsApp directly to our front desk.
                </p>
                <button
                  onClick={handleWhatsAppRedirect}
                  className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-mono text-xs uppercase tracking-wider rounded-sm transition-all shadow-md select-none focus:outline-none inline-block cursor-pointer"
                >
                  WhatsApp Front Desk
                </button>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-navy-950 text-beige-100 hover:bg-navy-900 font-mono text-xs uppercase tracking-wider rounded-sm"
                >
                  Minimize Confirmation
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
