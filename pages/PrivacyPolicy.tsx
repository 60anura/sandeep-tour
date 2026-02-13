
import React from 'react';
import { Shield, Lock, Eye, FileText, ChevronRight } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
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
            <Shield size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 font-playfair">Privacy Policy</h1>
          <p className="text-lg text-slate-500 font-medium">Last Updated: March 15, 2024</p>
        </div>

        {/* Content Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-slate-100">
          <div className="prose prose-slate max-w-none space-y-12">
            
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <Eye size={20} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 m-0">Introduction</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                At Sandeep Tours, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website or book our travel services. By using our services, you consent to the data practices described in this policy.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <FileText size={20} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 m-0">Information We Collect</h2>
              </div>
              <div className="space-y-4">
                <p className="text-slate-600 leading-relaxed">We collect information that you provide directly to us, including:</p>
                <ul className="space-y-3">
                  {['Personal identification (Name, email address, phone number)', 'Travel documentation (Passport details for bookings)', 'Payment information (Processed securely through third-party partners)', 'Inquiry details through our AI Travel Assistant'].map((item, idx) => (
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
                  <Lock size={20} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 m-0">How We Use Your Data</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Your data is used primarily to process bookings, provide personalized travel advice via our AI assistant, and send you important updates regarding your tours. We never sell your personal information to third parties. We only share necessary data with our trusted local partners (hotels, transport providers) to fulfill your travel itinerary.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <Shield size={20} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 m-0">Data Security</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                We implement a variety of security measures to maintain the safety of your personal information. All sensitive information is transmitted via Secure Socket Layer (SSL) technology and then encrypted into our database to be only accessed by those authorized with special access rights to such systems.
              </p>
            </section>

            <section className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Questions about your privacy?</h3>
              <p className="text-slate-500 mb-6">If you have any questions about this Privacy Policy or our treatment of your personal data, please contact us.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="bg-white px-6 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-700">
                  privacy@sandeeptours.lk
                </div>
                <div className="bg-white px-6 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-700">
                  +94 77 123 4567
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
