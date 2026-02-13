
import React from 'react';
import { Gavel, CreditCard, AlertCircle, Info, ChevronRight } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-32 pb-24">
      {/* Background Blue Shade - Top Right Corner */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[800px] -translate-y-1/4 translate-x-1">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-400/50 to-transparent rounded-full blur-2xl opacity-80"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-200/40 to-blue-400/50 rounded-full blur-3xl"></div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-6 text-blue-600 animate-bounce">
            <Gavel size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 font-playfair">Terms of Service</h1>
          <p className="text-lg text-slate-500 font-medium">Effective Date: March 15, 2024</p>
        </div>

        {/* Content Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-slate-100">
          <div className="prose prose-slate max-w-none space-y-12">
            
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <Info size={20} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 m-0">1. Agreement to Terms</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                By accessing or using the Sandeep Tours website and services, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our services.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <CreditCard size={20} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 m-0">2. Booking & Payments</h2>
              </div>
              <div className="space-y-4">
                <p className="text-slate-600 leading-relaxed">All tour bookings are subject to availability. To confirm a booking:</p>
                <ul className="space-y-3">
                  {[
                    'A deposit or full payment as specified in the package is required.',
                    'All prices are in USD unless stated otherwise.',
                    'Prices are subject to change based on seasonality and local tax adjustments.',
                    'Invoices must be paid within the specified time frame to maintain booking status.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-600">
                      <ChevronRight className="text-blue-500 mt-1 shrink-0" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <AlertCircle size={20} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 m-0">3. Cancellation & Refunds</h2>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                Our cancellation policy varies by tour package. Generally:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-black text-slate-900 mb-2">30+ Days Before</h4>
                  <p className="text-slate-500 text-sm">Full refund minus an administrative processing fee.</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-black text-slate-900 mb-2">Within 14 Days</h4>
                  <p className="text-slate-500 text-sm">50% refund, depending on specific hotel/partner policies.</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <Gavel size={20} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 m-0">4. Limitation of Liability</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Sandeep Tours acts as an intermediary between travelers and service providers (hotels, airlines, local guides). While we vet all partners for quality, we are not liable for injury, loss, or damage caused by third-party providers or events beyond our control (weather, political unrest). We strongly recommend all travelers obtain comprehensive travel insurance.
              </p>
            </section>

            <section className="bg-slate-900 p-8 rounded-[2rem] text-white">
              <h3 className="text-xl font-bold mb-4">Governing Law</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                These terms are governed by and construed in accordance with the laws of Sri Lanka. Any disputes relating to these terms will be subject to the exclusive jurisdiction of the courts of Sri Lanka.
              </p>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
