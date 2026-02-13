
import React from 'react';
import { Heart, Compass, Trophy, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
  <div className="relative min-h-screen pt-32 pb-24">
      {/* Background Blue Shade - Top Right Corner */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[800px] -translate-y-1/4 translate-x-1">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-400/50 to-transparent rounded-full blur-2xl opacity-80"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-200/40 to-blue-400/50 rounded-full blur-3xl"></div>
        </div>
      </div>
	  
     {/* Header Section */}
      <section className="pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-6 text-blue-600 animate-bounce">
              <Award size={32} />
            </div>
            <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-sm block mb-4">Our Journey</span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 font-playfair mb-8 leading-tight">
              Pioneering Modern <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Travel Experiences</span>
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              Sandeep Tours was born from a simple passion: to help people discover the extraordinary. What started as a small family-run agency in 2010 has evolved into a leading travel facilitator, serving thousands of happy travelers every year.
            </p>
          </div>
        </div>
      </section>

      {/* Culture Image */}
      <section className="container mx-auto px-4 -mt-12 relative z-10">
        <div className="rounded-[3rem] overflow-hidden h-[500px] shadow-2xl">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" alt="Our Team" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all duration-300">
              <Compass className="h-12 w-12 text-blue-600 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To bridge cultures and connect people through authentic, life-changing travel experiences that respect both locals and environments.
              </p>
            </div>
            
            <div className="p-10 bg-slate-900 text-white rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all duration-300">
              <Heart className="h-12 w-12 text-blue-500 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Passion</h3>
              <p className="text-slate-400 leading-relaxed">
                We don't just book tickets; we curate moments. From the first spark of inspiration to your journey home, we are with you every step.
              </p>
            </div>
            
            <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all duration-300">
              <Trophy className="h-12 w-12 text-cyan-600 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Quality</h3>
              <p className="text-slate-600 leading-relaxed">
                Compromise is not in our vocabulary. We vet every partner, hotel, and guide to ensure you receive the excellence you deserve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm block mb-4">The Faces Behind The Name</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">Meet Our Experts</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Sandeep Verma", role: "Founder & CEO", img: "/img/sandeep.png" },
              { name: "Anjali Gupta", role: "Head of Operations", img: "/img/adeepa.png" },
              { name: "David Miller", role: "Senior Travel Consultant", img: "/img/stepheny.png" },
              { name: "Sarah Chen", role: "Customer Experience Manager", img: "/img/george.png" }
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="relative overflow-hidden rounded-[2rem] h-80 mb-6">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">{member.name}</h4>
                <p className="text-slate-500 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
