import React, { useState, useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { TOURS_DATA } from '../constants';
import { 
  CheckCircle2, Clock, MapPin, Star, Calendar, Users, 
  ShieldCheck, ChevronRight, X, ArrowRight, Printer, Sparkles,
  User, Mail, Phone, MessageSquare, Shield
} from 'lucide-react';
import { sendEmailNotification } from '../services/notificationService';

const TourDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const tour = TOURS_DATA.find(t => t.id === id);
  
  // Tab State
  const [activeTab, setActiveTab] = useState<'overview' | 'itinerary'>('overview');
  
  // Selection State (Sidebar)
  const [numGuests, setNumGuests] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  
  // Booking Flow State
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Customer Information State
  const [customerInfo, setCustomerInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  if (!tour) return <Navigate to="/tours" />;

  // Dynamic Pricing Calculations
  const taxRate = 45; 
  const subtotal = tour.price * numGuests;
  const totalTax = taxRate * numGuests;
  const totalCost = subtotal + totalTax;

  // Step 1: Trigger Detailed Form
  const handleInitialReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate) {
      alert("Please select a departure date to continue.");
      return;
    }
    setShowCustomerForm(true);
  };

  // Step 2: Final Submission & Real Email Dispatch
  const handleFinalBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooking(true);
    
    try {
      // Dispatch Real Email Notification to Admin/Backend Gmail
      const emailSent = await sendEmailNotification({
        to: 'bookings@sandeeptours.lk', // This will go to your configured Gmail
        from: customerInfo.email,
        from_name: customerInfo.fullName,
        subject: `NEW RESERVATION: ${tour.title} (ID: ${tour.id})`,
        type: 'BOOKING',
        phone: customerInfo.phone,
        tour_name: tour.title,
        party_size: numGuests,
        departure_date: selectedDate,
        total_cost: totalCost,
        message: customerInfo.specialRequests || 'No special requests provided.'
      });

      if (emailSent) {
        const generatedId = `ST-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        setBookingId(generatedId);
        setIsBooking(false);
        setShowCustomerForm(false);
        setBookingConfirmed(true);
      } else {
        throw new Error("Email service refused delivery.");
      }
    } catch (error: any) {
      alert(error.message || "Something went wrong with your reservation. Please try again.");
      setIsBooking(false);
    }
  };

  // Prevent scroll when modals are open
  useEffect(() => {
    if (bookingConfirmed || showCustomerForm) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [bookingConfirmed, showCustomerForm]);

  return (
    <div className="relative min-h-screen pt-32 pb-24">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[800px] -translate-y-1/4 translate-x-1">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-400/50 to-transparent rounded-full blur-2xl opacity-80"></div>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative h-[60vh] min-h-[450px]">
        <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-12 left-0 w-full">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                {tour.category}
              </span>
              <div className="flex items-center gap-1 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-white text-xs font-bold border border-white/20">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                {tour.rating} ({tour.reviews} Reviews)
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 max-w-4xl font-playfair leading-tight drop-shadow-2xl">
              {tour.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-white/90 font-bold uppercase tracking-widest text-[10px] md:text-xs">
              <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-xl">
                <MapPin className="text-blue-400" size={16} />
                {tour.location}
              </div>
              <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-xl">
                <Clock className="text-blue-400" size={16} />
                {tour.duration}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Tabs Navigation */}
            <div className="flex border-b border-slate-100 mb-8 overflow-x-auto scrollbar-hide">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`pb-4 px-8 text-xs font-black uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${
                  activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveTab('itinerary')}
                className={`pb-4 px-8 text-xs font-black uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${
                  activeTab === 'itinerary' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                Detailed Itinerary
              </button>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100">
              {activeTab === 'overview' ? (
                <div className="animate-in fade-in duration-500">
                  <h3 className="text-2xl font-black text-slate-900 mb-6 font-playfair">About This Expedition</h3>
                  <p className="text-xl text-slate-600 leading-relaxed mb-12">
                    {tour.description}
                  </p>

                  <h3 className="text-2xl font-black text-slate-900 mb-6 font-playfair">Tour Highlights</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                    {tour.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-4 p-5 bg-blue-50/50 rounded-2xl border border-blue-100/50 hover:bg-blue-50 transition-colors">
                        <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
                          <CheckCircle2 className="text-white" size={18} />
                        </div>
                        <span className="font-bold text-slate-800">{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <ShieldCheck size={120} />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-8">
                        <ShieldCheck className="text-blue-500" size={32} />
                        <h3 className="text-2xl font-black font-playfair">Premium Inclusions</h3>
                      </div>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 text-slate-400 font-medium text-sm">
                        <li className="flex items-center gap-3"><ChevronRight size={14} className="text-blue-500" /> Accommodation at 5-Star Boutique Hotels</li>
                        <li className="flex items-center gap-3"><ChevronRight size={14} className="text-blue-500" /> Daily Gourmet Breakfast & Dinner</li>
                        <li className="flex items-center gap-3"><ChevronRight size={14} className="text-blue-500" /> Private English-speaking Chauffeur Guide</li>
                        <li className="flex items-center gap-3"><ChevronRight size={14} className="text-blue-500" /> Luxury AC Transport (WIFI & Refreshments)</li>
                        <li className="flex items-center gap-3"><ChevronRight size={14} className="text-blue-500" /> Comprehensive Travel Insurance</li>
                        <li className="flex items-center gap-3"><ChevronRight size={14} className="text-blue-500" /> VIP Entry to UNESCO World Heritage Sites</li>
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in duration-500 space-y-10 py-4">
                  <h3 className="text-2xl font-black text-slate-900 mb-8 font-playfair">Day-by-Day Journey</h3>
                  {tour.itinerary.map((item, idx) => (
                    <div key={idx} className="relative pl-16 pb-12 last:pb-0 border-l-2 border-slate-100">
                      <div className="absolute left-[-1.25rem] top-0 h-10 w-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-sm font-black border-4 border-white shadow-xl shadow-blue-500/20">
                        {item.day}
                      </div>
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Day {item.day} Exploration</span>
                        <h4 className="text-2xl font-black text-slate-900 mb-2">{item.title}</h4>
                        <p className="text-slate-600 leading-relaxed font-medium">{item.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Reservation Card */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden transform transition-transform hover:shadow-blue-500/10">
              <div className="bg-slate-900 p-10 text-white relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-600 rounded-full blur-[60px] opacity-30"></div>
                <div className="relative z-10">
                  <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-3">Instant Reservation</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black font-playfair">${tour.price}</span>
                    <span className="text-slate-500 font-bold">/ person</span>
                  </div>
                </div>
              </div>
              
              <div className="p-10 space-y-8">
                <form onSubmit={handleInitialReserve} className="space-y-6">
                  {/* Date Selection */}
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Preferred Departure</label>
                    <div className="relative group">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600" size={18} />
                      <input 
                        type="date" 
                        required
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-900 transition-all cursor-pointer" 
                      />
                    </div>
                  </div>

                  {/* Guests Selection */}
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Party Size</label>
                    <div className="relative group">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600" size={18} />
                      <select 
                        value={numGuests}
                        onChange={(e) => setNumGuests(parseInt(e.target.value))}
                        className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-900 appearance-none cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                          <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Pricing Summary */}
                  <div className="pt-6 space-y-4 border-t border-slate-100">
                    <div className="flex justify-between items-center text-sm font-bold text-slate-500">
                      <span>Expedition (x{numGuests})</span>
                      <span className="text-slate-900">${subtotal.toLocaleString()}.00</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold text-slate-500">
                      <span>Taxes & Service Fees</span>
                      <span className="text-slate-900">${totalTax.toLocaleString()}.00</span>
                    </div>
                    <div className="h-px bg-slate-100 my-2"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-black text-slate-900">Total Investment</span>
                      <span className="text-3xl font-black text-blue-600">${totalCost.toLocaleString()}.00</span>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-[1.5rem] font-black text-lg transition-all shadow-xl shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-3 group"
                  >
                    Confirm & Reserve
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
                
                <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-blue-500" />
                  Secure Booking Guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILED CUSTOMER FORM MODAL */}
      {showCustomerForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-500">
          <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl" onClick={() => setShowCustomerForm(false)}></div>
          
          <div className="relative z-10 w-full max-w-2xl bg-white rounded-[3rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 duration-300">
            <div className="bg-slate-900 p-8 text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg">
                  <User size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black font-playfair uppercase tracking-wider">Guest Information</h3>
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Final Step of Reservation</p>
                </div>
              </div>
              <button 
                onClick={() => setShowCustomerForm(false)}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleFinalBooking} className="p-8 md:p-12 space-y-6 max-h-[70vh] overflow-y-auto scrollbar-hide">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600" size={18} />
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={customerInfo.fullName}
                      onChange={(e) => setCustomerInfo({...customerInfo, fullName: e.target.value})}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600" size={18} />
                    <input 
                      type="email"
                      required
                      placeholder="alex@traveler.com"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Phone Number</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600" size={18} />
                  <input 
                    type="tel"
                    required
                    placeholder="+94 XX XXX XXXX"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Special Requirements</label>
                <div className="relative group">
                  <MessageSquare className="absolute left-4 top-6 text-slate-400 group-focus-within:text-blue-600" size={18} />
                  <textarea 
                    placeholder="Dietary preferences, accessibility needs, or any other notes..."
                    rows={4}
                    value={customerInfo.specialRequests}
                    onChange={(e) => setCustomerInfo({...customerInfo, specialRequests: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold resize-none"
                  ></textarea>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Total Amount to Pay</span>
                  <span className="text-2xl font-black text-blue-600">${totalCost.toLocaleString()}.00</span>
                </div>
                <p className="text-[10px] font-bold text-blue-400 uppercase">Includes all local taxes and service fees.</p>
              </div>

              <button 
                type="submit"
                disabled={isBooking}
                className="w-full py-5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-[1.5rem] font-black text-lg transition-all shadow-xl shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-3"
              >
                {isBooking ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending Booking Confirmation...
                  </>
                ) : (
                  <>Complete My Booking <CheckCircle2 size={20} /></>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">
                <span className="flex items-center gap-1"><Shield size={12} className="text-blue-500" /> SSL Encrypted</span>
                <span className="flex items-center gap-1"><Shield size={12} className="text-blue-500" /> Payment Protection</span>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FINAL RESERVATION CONFIRMATION MODAL */}
      {bookingConfirmed && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-500">
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-2xl" onClick={() => setBookingConfirmed(false)}></div>
          
          <div className="relative z-10 w-full max-w-4xl bg-white rounded-[3.5rem] overflow-hidden shadow-2xl animate-in zoom-in duration-300">
            <button 
              onClick={() => setBookingConfirmed(false)}
              className="absolute top-8 right-8 p-3 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors text-slate-900"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col md:flex-row h-full">
              <div className="w-full md:w-1/2 p-10 md:p-16 bg-slate-50">
                <div className="flex items-center gap-3 mb-10">
                  <div className="p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/20 text-white">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black font-playfair text-slate-900">Sandeep Tours</h4>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Reservation Success</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Booking Reference</p>
                    <h3 className="text-2xl font-black text-slate-900">{bookingId}</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-400">Guest Name</span>
                      <span className="text-slate-900 text-right">{customerInfo.fullName}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-400">Expedition</span>
                      <span className="text-slate-900 text-right">{tour.title}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-400">Departure</span>
                      <span className="text-slate-900">{new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-400">Party Size</span>
                      <span className="text-slate-900">{numGuests} Traveler{numGuests > 1 ? 's' : ''}</span>
                    </div>
                    <div className="h-px bg-slate-200 my-4"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-black text-slate-900">Total Paid</span>
                      <span className="text-2xl font-black text-blue-600">${totalCost.toLocaleString()}.00</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center items-center text-center">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-8 animate-bounce">
                  <CheckCircle2 size={56} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-6 font-playfair">Your Journey Awaits!</h2>
                <p className="text-slate-500 font-medium mb-10 leading-relaxed">
                  Confirmation has been sent to <span className="text-slate-900 font-bold">{customerInfo.email}</span>. Our travel concierge will contact you within 12 hours at <span className="text-slate-900 font-bold">{customerInfo.phone}</span> to finalize the details.
                </p>

                <div className="flex flex-col w-full gap-4">
                  <button 
                    onClick={() => window.print()}
                    className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95 shadow-xl"
                  >
                    <Printer size={18} /> Print Confirmation
                  </button>
                  <Link 
                    to="/tours"
                    className="w-full py-4 bg-slate-100 text-slate-900 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-slate-200 transition-all active:scale-95"
                  >
                    Back to Tours
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TourDetails;