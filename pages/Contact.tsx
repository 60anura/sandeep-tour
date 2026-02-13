
import React, { useState, useEffect } from 'react';
import { Mail, Phone, Send, MessageCircle, Clock, X, CheckCircle2, Sparkles, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { sendEmailNotification } from '../services/notificationService';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'New Booking Inquiry',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await sendEmailNotification({
        to: 'admin@sandeeptours.lk',
        from: formData.email,
        from_name: formData.name,
        subject: `CONTACT: ${formData.subject}`,
        type: 'CONTACT',
        message: formData.message
      });
      setIsSuccess(true);
    } catch (error) {
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (isSuccess) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isSuccess]);

  return (
    <div className="relative min-h-screen pt-40 pb-24">
      {/* Background Blue Shade - Top Right Corner */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[800px] -translate-y-1/4 translate-x-1">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-400/50 to-transparent rounded-full blur-2xl opacity-80"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-200/40 to-blue-400/50 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info Side */}
          <div className="max-w-xl">
            <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-6 text-blue-600 animate-bounce">
              <Send size={32} />
            </div>
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm block mb-4">Get In Touch</span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">
              Let's Plan Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Next Big Thing</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-12">
              Have questions about a package? Need a custom itinerary? Our travel experts are available 24/7 to assist you.
            </p>
            
            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="h-14 w-14 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                  <Phone className="text-blue-600 h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us Anywhere</h4>
                  <p className="text-slate-500 font-medium">+94 77 800 7730</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="h-14 w-14 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                  <Mail className="text-cyan-600 h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Our Team</h4>
                  <p className="text-slate-500 font-medium">info@sandeeptourslk.com</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="h-14 w-14 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                  <Clock className="text-blue-600 h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Working Hours</h4>
                  <p className="text-slate-500 font-medium">Mon - Sun: 24/7 Support</p>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="p-8 bg-blue-600 rounded-[2rem] text-white flex items-center gap-6 shadow-xl shadow-blue-500/20">
              <div className="p-3 bg-white/20 rounded-xl">
                <MessageCircle size={32} />
              </div>
              <div>
                <p className="text-blue-100 text-sm font-medium uppercase tracking-widest mb-1">Response Time</p>
                <h4 className="text-2xl font-black">Under 15 Minutes</h4>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white/80 backdrop-blur-sm rounded-[3rem] p-8 md:p-20 shadow-2xl shadow-slate-200 border border-slate-100">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 font-medium"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Subject</label>
                <select 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 font-medium appearance-none"
                >
                  <option>New Booking Inquiry</option>
                  <option>Custom Tour Package</option>
                  <option>Partnership Opportunity</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Your Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us about your dream trip..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 font-medium resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-700 text-white rounded-[1.5rem] font-black text-lg transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>Send Message <Send size={20} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {isSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-500">
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-2xl" onClick={() => setIsSuccess(false)}></div>
          
          <div className="relative z-10 w-full max-w-4xl bg-white rounded-[3.5rem] overflow-hidden shadow-2xl animate-in zoom-in duration-300">
            <button 
              onClick={() => setIsSuccess(false)}
              className="absolute top-8 right-8 p-3 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors text-slate-900"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col md:flex-row h-full">
              {/* Left: Summary */}
              <div className="w-full md:w-1/2 p-10 md:p-16 bg-slate-50">
                <div className="flex items-center gap-3 mb-10">
                  <div className="p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/20 text-white">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black font-playfair text-slate-900">Sandeep Tours</h4>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Inquiry Received</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Subject</p>
                    <h3 className="text-xl font-black text-slate-900">{formData.subject}</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-400">Sender</span>
                      <span className="text-slate-900 text-right">{formData.name}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-400">Email</span>
                      <span className="text-slate-900">{formData.email}</span>
                    </div>
                    <div className="h-px bg-slate-200 my-4"></div>
                    <div className="p-4 bg-blue-50 rounded-xl text-blue-600 text-xs font-bold leading-relaxed">
                      Sandeep Tours administration has been notified via email. We will reach back to you shortly.
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Message */}
              <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center items-center text-center">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-8 animate-bounce">
                  <CheckCircle2 size={56} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-6 font-playfair">Message Sent!</h2>
                <p className="text-slate-500 font-medium mb-10 leading-relaxed">
                  Thank you for reaching out. A copy of your inquiry has been sent to your email address. Our team is already looking into your request.
                </p>

                <div className="flex flex-col w-full gap-4">
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95 shadow-xl"
                  >
                    Close Window
                  </button>
                  <Link 
                    to="/"
                    className="w-full py-4 bg-slate-100 text-slate-900 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-slate-200 transition-all active:scale-95"
                  >
                    Return Home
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

export default Contact;
