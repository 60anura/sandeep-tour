
import React, { useRef, useState, useEffect } from 'react';
import { 
  Search, MapPin, Calendar, Users, Shield, Award, Globe, 
  ChevronRight, Star, Quote, ChevronLeft, ArrowRight, Camera, 
  Sparkles, X, CheckCircle2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import TourCard from '../components/TourCard';
import { TOURS_DATA } from '../constants';

interface Vehicle {
  name: string;
  image: string;
  images: string[];
  pax: string;
  features: string[];
  desc: string;
  price: number;
  category: string;
}

const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredTours = TOURS_DATA.slice(0, 3);
  const testimonialRef = useRef<HTMLDivElement>(null);
  
  // Search State
  const [searchLocation, setSearchLocation] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [searchGuests, setSearchGuests] = useState('1 Person');

  // Modal/Fleet State
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHoveringTestimonials, setIsHoveringTestimonials] = useState(false);

  // Auto-scroll Testimonials logic
  useEffect(() => {
    let scrollInterval: any;
    
    if (!isHoveringTestimonials) {
      scrollInterval = setInterval(() => {
        if (testimonialRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = testimonialRef.current;
          
          // Check if we've reached near the end
          if (scrollLeft + clientWidth >= scrollWidth - 1) {
            // Jump back to start without smooth behavior to make it look like a loop 
            // (cloning would be better for infinite but this fixes the "stuck" issue)
            testimonialRef.current.scrollTo({ left: 0, behavior: 'auto' });
          } else {
            testimonialRef.current.scrollLeft += 1;
          }
        }
      }, 30); // 30ms for a truly "slow" and smooth cinematic crawl
    }

    return () => clearInterval(scrollInterval);
  }, [isHoveringTestimonials]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchLocation) params.set('search', searchLocation);
    navigate(`/tours?${params.toString()}`);
  };

  const scrollTestimonials = (direction: 'left' | 'right') => {
    if (testimonialRef.current) {
      // Temporarily pause auto-scroll feel by disabling the hover state if needed, 
      // but here we just perform the scroll.
      const scrollAmount = direction === 'left' ? -400 : 400;
      testimonialRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (selectedVehicle) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [selectedVehicle]);

  const navigateVehicleImage = (direction: 'next' | 'prev') => {
    if (!selectedVehicle) return;
    let nextIndex = direction === 'next' ? activeImageIndex + 1 : activeImageIndex - 1;
    if (nextIndex >= selectedVehicle.images.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = selectedVehicle.images.length - 1;
    setActiveImageIndex(nextIndex);
  };
  
  const testimonials = [
    {
      name: "Jane Doe",
      location: "United Kingdom",
      text: "Amazing team! Always smiling and helpful. The driver was very safe and the guide knew everything about the history. Highly recommended!",
      img: "https://i.pravatar.cc/150?u=jane"
    },
    {
      name: "Mark Thompson",
      location: "Germany",
      text: "The vehicle was brand new and very comfortable. We saw so many leopards in Yala! It was the highlight of our trip.",
      img: "https://i.pravatar.cc/150?u=mark"
    },
    {
      name: "Sophie Laurent",
      location: "France",
      text: "Expertly curated private tour. We explored Sri Lanka at our own pace and felt like VIPs throughout the journey.",
      img: "https://i.pravatar.cc/150?u=sophie"
    },
    {
      name: "Hans Mueller",
      location: "Germany",
      text: "Exceptional service from start to finish. Sandeep was incredibly professional and patient with our requests.",
      img: "https://i.pravatar.cc/150?u=hans"
    },
    {
      name: "Elena Rossi",
      location: "Italy",
      text: "A magical journey through the tea plantations. Everything was perfectly organized. I will definitely return!",
      img: "https://i.pravatar.cc/150?u=elena"
    }
  ];

  // Added price and category to fleet items to match Vehicle interface
  const fleet: Vehicle[] = [
    {
      name: "Luxury Car",
      image: "/img/Toyota_Prius_Car.png",
	  images: [
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200"
      ],
      pax: "1-3 Passengers",
      features: ["A/C", "Premium Audio"],
      desc: "Ideal for solo travelers or couples looking for a comfortable and private journey around the island.",
      price: 45,
      category: "Luxury Sedan"
    },
    {
      name: "Premium Minivan",
      image: "img/Toyota_Hi_Roof_Van.png",
	  images: [
        "/img/Toyota_Hi_Roof_Van 1.png",
        "/img/Toyota_Hi_Roof_Van 2.png",
        "/img/Toyota_Hi_Roof_Van 3.png",
		"/img/Toyota_Hi_Roof_Van 4.png"
      ],
      pax: "4-6 Passengers",
      features: ["Spacious", "Dual A/C"],
      desc: "Perfect for small families or groups of friends. Ample luggage space and extra legroom for long drives.",
      price: 65,
      category: "Family Van"
    },
    {
      name: "Comfort Minibus",
      image: "/img/Toyota_Coaster_Bus.png",
	  images: [
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=1200"
      ],
      pax: "7-15 Passengers",
      features: ["WiFi", "TV Screen"],
      desc: "Great for larger groups. Enjoy the journey together with panoramic windows and reclining seats.",
      price: 95,
      category: "Small Group Bus"
    }
  ];

  const moments = [
    {
	  title: "Spiritual Heritage",
      location: "Kandy Temple",
      image: "/img/Temple_of_Tooth_Relic_Kandy.png",
      size: "medium"      
    },
    {
      title: "Ancient Ruins",
      location: "Sigiriya Rock",
      image: "/img/Sigiriya_Rock.png",
      size: "small"
    },
    {
      title: "Tea Country",
      location: "Nuwara Eliya",
      image: "/img/Hill_Country_Sri_Lanka.png",
      size: "small"
    },
    {
      title: "Coastal Bliss",
      location: "Galle Beach",
      image: "/img/Gall_Lighthouse.png",
      size: "small"
    },
    {
      title: "Wildlife Encounters",
      location: "Udawalawe National Park",
      image: "/img/Udawalawe_Elephant_Safari.png",
      size: "medium" 
    },
	{
      title: "Nature Lover",
      location: "Ahungalla Beach",
      image: "/img/Turtle_Conservation.png",
      size: "small"
    }
  ];

 return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/img/Home.png"
            alt="Hero background"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-15 text-center text-white">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 font-playfair">
            Sandeep Tours <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Your Private Journey Partner</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-200 mb-12 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-200">
            Discover Sri Lanka at your own pace. We craft tailor-made experiences just for you.
          </p>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-3 md:p-4 shadow-2xl animate-in fade-in slide-in-from-bottom-16 duration-700 delay-300">
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                <MapPin className="h-5 w-5 text-blue-600" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Location</p>
                  <input 
                    placeholder="Where to?" 
                    className="bg-transparent text-slate-900 font-semibold focus:outline-none w-full placeholder:text-slate-400" 
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Date</p>
                  <input 
                    type="date" 
                    className="bg-transparent text-slate-900 font-semibold focus:outline-none w-full" 
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                <Users className="h-5 w-5 text-blue-600" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Guests</p>
                  <select 
                    className="bg-transparent text-slate-900 font-semibold focus:outline-none w-full appearance-none"
                    value={searchGuests}
                    onChange={(e) => setSearchGuests(e.target.value)}
                  >
                    <option>1 Person</option>
                    <option>2 People</option>
                    <option>4+ People</option>
                  </select>
                </div>
              </div>
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white h-20 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all hover:shadow-xl hover:shadow-blue-500/30"
              >
                <Search className="h-5 w-5" />
                Search Tours
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}

      <section className="py-16 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
                <h3 className="text-2xl lg:text-5xl font-black text-slate-900 mb-1">12<span className="text-blue-600">+</span></h3>
                <p className="text-s font-bold text-slate-500 uppercase tracking-widest">Years Experience</p>
            </div>
            <div className="text-center">
                <h3 className="text-2xl lg:text-5xl font-black text-slate-900 mb-1">850<span className="text-blue-600">+</span></h3>
                <p className="text-s font-bold text-slate-500 uppercase tracking-widest">Private Tours</p>
            </div>
            <div className="text-center">
                <h3 className="text-2xl lg:text-5xl font-black text-slate-900 mb-1">50<span className="text-blue-600">+</span></h3>
                <p className="text-s font-bold text-slate-500 uppercase tracking-widest">Destinations</p>
            </div>
            <div className="text-center">
                <h3 className="text-2xl lg:text-5xl font-black text-slate-900 mb-1">4.9<span className="text-blue-600 text-2xl lg:text-5xl">/5</span></h3>
                <p className="text-s font-bold text-slate-500 uppercase tracking-widest">Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] pointer-events-none opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
            
            <div className="max-w-xl">
              <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm block mb-4">Discover More</span>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-4 font-playfair">
                Day Trips & Excursions
              </h2>
            </div>
			<a href="/tours" className="text-blue-600 font-bold hover:text-white-700 flex items-center gap-2 transition-colors">
            Explore All Tours 
              <div className="p-2 rounded-full border border-slate-200 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                <Search size={18} />
              </div>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTours.map(tour => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <img src="/img/travelling.png" alt="Travel" loading="lazy" className="w-full h-80 object-cover rounded-3xl shadow-xl" />
                <img src="/img/walking.png" alt="Travel" loading="lazy" className="w-full h-80 object-cover rounded-3xl shadow-xl mt-12" />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-100 rounded-full blur-3xl opacity-50"></div>
            </div>
            
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm block mb-4">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-black leading-tight text-slate-900 mb-8 font-playfair">
                Every Journey is a <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">New Story</span>
              </h2>
              
              <div className="space-y-8">
                <div className="flex gap-6 group">
                  <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Globe className="h-8 w-8 text-blue-600 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Global Expertise</h4>
                    <p className="text-slate-600 leading-relaxed">Our local experts ensure you see the authentic side of every destination, not just the tourist traps.</p>
                  </div>
                </div>
                
                <div className="flex gap-6 group">
                  <div className="h-16 w-16 bg-cyan-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Shield className="h-8 w-8 text-cyan-600 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Safe & Secure</h4>
                    <p className="text-slate-600 leading-relaxed">Your safety is our priority. We partner with top-tier insurance providers and certified guides.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    {/* Our Private Fleet - Enhanced */}
	<section className="py-24 bg-slate-900 relative overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] pointer-events-none opacity-50 animate-pulse-slow"></div>
  <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-600/5 blur-[120px] pointer-events-none opacity-30"></div>
  
  <div className="container mx-auto px-4 relative z-10">
    <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm block">Travel in Style</span>
          <div className="w-8 h-px bg-gradient-to-r from-blue-600 to-transparent"></div>
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 font-playfair leading-tight">
          Our Private Fleet
          <span className="block text-lg font-normal text-blue-400 mt-2">
            Premium vehicles for exceptional journeys
          </span>
        </h2>
        <p className="text-slate-400 font-medium text-lg max-w-xl">
          Experience unparalleled comfort and safety with our meticulously maintained, modern vehicles.
        </p>
      </div>
      
      {/* Stats counter */}
      <div className="flex gap-8 md:gap-12">
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-black text-white mb-1">
            <span className="count-up" data-target="12">3</span>+
          </div>
          <div className="text-sm text-slate-400 uppercase tracking-wider">Vehicles</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-black text-white mb-1">
            <span className="count-up" data-target="500">250</span>+
          </div>
          <div className="text-sm text-slate-400 uppercase tracking-wider">5-Star Trips</div>
        </div>
      </div>
    </div>
    
    {/* Fleet cards with enhanced interactions */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {fleet.map((item, idx) => (
        <div 
          key={idx}
          className="group relative bg-gradient-to-br from-white to-slate-50 rounded-3xl border border-slate-200 hover:border-blue-400 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 shadow-lg overflow-hidden flex flex-col h-full transform hover:-translate-y-2"
          data-aos="fade-up"
          data-aos-delay={idx * 100}
        >
          {/* Premium badge */}
          <div className="absolute top-4 right-4 z-20">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
              </svg>
              Premium
            </span>
          </div>
          
          {/* Image container with hover zoom */}
          <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10"></div>
            <img 
              src={item.image} 
              alt={item.name} 
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Image navigation dots (simplified) */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1.5 z-20">
              {[0, 1, 2].map((dot) => (
                <div 
                  key={dot}
                  className={`w-1.5 h-1.5 rounded-full ${dot === 0 ? 'bg-white' : 'bg-white/50'}`}
                />
              ))}
            </div>
          </div>
          
          {/* Card content */}
          <div className="p-6 md:p-8 flex flex-col flex-grow">
            {/* Vehicle name and quick info */}
            <div className="mb-4">
              <div className="flex items-start justify-between">
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-700 transition-colors">
                  {item.name}
                </h3>
                <span className="text-lg font-black text-blue-600">
                  ${item.price}<span className="text-sm text-slate-500">/day</span>
                </span>
              </div>
              <p className="text-slate-600 text-sm mt-1">{item.category}</p>
            </div>
            
            {/* Features tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">
                <svg className="w-3.5 h-3.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                <span className="text-xs font-bold text-blue-700">{item.pax} Passengers</span>
              </div>
              
              {item.features.slice(0, 2).map((feature, fIdx) => (
                <span 
                  key={fIdx}
                  className="bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full text-slate-700 text-xs font-medium flex items-center gap-1.5"
                >
                  {feature === 'WiFi' && (
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  )}
                  {feature === 'Refreshments' && (
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.2 6.5 10.266a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                    </svg>
                  )}
                  {feature}
                </span>
              ))}
              
              {item.features.length > 2 && (
                <span className="bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full text-slate-700 text-xs font-medium">
                  +{item.features.length - 2} more
                </span>
              )}
            </div>
            
            {/* Description with read more */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow line-clamp-2">
              {item.desc}
            </p>
            
            {/* Quick view button and CTA */}
            <div className="space-y-4">
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    // Quick preview functionality
                    setSelectedVehicle(item);
                    setActiveImageIndex(0);
                  }}
                  className="flex-1 py-3 bg-slate-100 group-hover:bg-blue-50 text-slate-800 group-hover:text-blue-700 rounded-xl font-bold text-sm transition-all border border-slate-200 group-hover:border-blue-300 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Quick View
                </button>
                
                <button
                  onClick={() => {
                    setSelectedVehicle(item);
                    setActiveImageIndex(0);
                    // Optionally trigger modal directly
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-sm transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-blue-500/30 flex items-center justify-center gap-2 group/btn"
                >
                  Select Vehicle
                  <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
              
              {/* Availability indicator */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span>Available Now</span>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Instant Booking
                </button>
              </div>
            </div>
          </div>
          
          {/* Hover overlay effect */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400/30 rounded-3xl transition-all duration-500 pointer-events-none"></div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Vehicle Cinematic Lightbox (Gallery Preview Style) */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
          <div 
            className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl" 
            onClick={() => setSelectedVehicle(null)}
          ></div>
          
          <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedVehicle(null)}
              className="absolute -top-12 right-0 md:top-0 md:-right-16 text-white/50 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={40} />
            </button>

            {/* Cinematic Image Container */}
            <div className="relative w-full aspect-video md:aspect-[14/5] rounded-[3rem] overflow-hidden shadow-2xl bg-black animate-in zoom-in duration-300">
              <img 
                src={selectedVehicle.images[activeImageIndex]} 
                alt={`${selectedVehicle.name} ${activeImageIndex + 1}`}
                loading="lazy"
                className="w-full h-full object-cover md:object-contain"
              />
              
              {/* Navigation Arrows */}
              <button 
                onClick={(e) => { e.stopPropagation(); navigateVehicleImage('prev'); }}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/20 transition-all border border-white/20 shadow-xl"
              >
                <ChevronLeft size={32} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); navigateVehicleImage('next'); }}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/20 transition-all border border-white/20 shadow-xl"
              >
                <ChevronRight size={32} />
              </button>

              {/* Counter Tag */}
              <div className="absolute top-8 left-8 flex items-center gap-2 bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-2xl border border-white/10 font-black text-xs uppercase tracking-widest">
                <Camera size={14} />
                Image {activeImageIndex + 1} of {selectedVehicle.images.length}
              </div>
            </div>

            {/* Info Overlay / Action Bar */}
            <div className="mt-8 w-full max-w-4xl text-center text-white">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10">
                <div className="text-left">
                  <span className="text-blue-400 text-[10px] font-black uppercase tracking-widest block mb-1">Premium Choice</span>
                  <h2 className="text-3xl md:text-4xl font-black font-playfair mb-3">{selectedVehicle.name}</h2>
                  <div className="flex flex-wrap gap-3">
                    {selectedVehicle.features.map((f, i) => (
                      <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-lg text-xs font-bold text-white/80">
                        <Sparkles size={12} className="text-blue-400" />
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    alert(`${selectedVehicle.name} selection confirmed for your tour!`);
                    setSelectedVehicle(null);
                  }}
                  className="px-12 py-5 bg-blue-600 text-white rounded-2xl font-black shadow-2xl shadow-blue-600/30 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 uppercase tracking-widest"
                >
                  Confirm Selection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Capturing Authentic Moments Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-2xl mb-4 text-blue-600">
              <Camera size={32} />
            </div>
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm block mb-4">Our Visual Diary</span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 font-playfair mb-6">Capturing Authentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Moments</span></h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">A glimpse into the extraordinary landscapes and unforgettable journeys shared by our travelers.</p>
          </div>

          {/* Bento Grid Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[800px] md:h-[600px]">
            {moments.map((moment, idx) => (
              <div 
                key={idx} 
                className={`group relative overflow-hidden rounded-[2.5rem] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 
                ${moment.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}
                ${moment.size === 'medium' ? 'md:col-span-2 md:row-span-1' : ''}
                ${moment.size === 'small' ? 'md:col-span-1 md:row-span-1' : ''}`}
              >
                <img 
                  src={moment.image} 
                  alt={moment.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-2 text-blue-400 mb-2">
                    <MapPin size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">{moment.location}</span>
                  </div>
                  <h4 className="text-2xl font-black text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{moment.title}</h4>
                </div>
                <div className="absolute top-6 right-6 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles size={16} />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
			  <Link 
				to="/gallery"
				className="inline-flex items-center gap-2 font-black text-slate-900 hover:text-blue-600 transition-colors group"
			  >
				Visit Our Gallery
				<ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
			  </Link>
			</div>
        </div>
      </section>

      {/* Testimonials - Fixed Auto-scroll and Navigation */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
            <div>
              <span className="text-blue-400 text-sm font-black uppercase tracking-widest mb-4 block">Testimonials</span>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-4 font-playfair">Our Success Stories</h2>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={(e) => { e.preventDefault(); scrollTestimonials('left'); }} 
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors z-20"
              >
                <ChevronLeft />
              </button>
              <button 
                onClick={(e) => { e.preventDefault(); scrollTestimonials('right'); }} 
                className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors z-20"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          
          <div 
            ref={testimonialRef}
            onMouseEnter={() => setIsHoveringTestimonials(true)}
            onMouseLeave={() => setIsHoveringTestimonials(false)}
            className="flex gap-8 overflow-x-auto scrollbar-hide pb-8 select-none"
            style={{ scrollBehavior: 'auto' }} // Override for 1px increments, buttons use .scrollBy({behavior: 'smooth'})
          >
            {testimonials.map((t, idx) => (
                <div key={idx} className="min-w-[320px] md:min-w-[450px] bg-white/5 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/5 relative group shrink-0">
                    <Quote className="text-blue-500/20 h-24 w-24 absolute top-8 right-8" />
                    <div className="flex items-center gap-5 mb-8">
                        <img src={t.img} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-blue-600 p-0.5" />
                        <div>
                            <h4 className="text-white font-black text-xl">{t.name}</h4>
                            <span className="text-slate-500 text-sm font-bold">{t.location}</span>
                        </div>
                    </div>
                    <p className="text-slate-200 leading-relaxed italic text-xl font-medium mb-8">"{t.text}"</p>
                    <div className="flex gap-1 text-blue-500">
                        {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-current" />)}
                    </div>
                </div>
            ))}
          </div>
        </div>
      </section>
	  

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-blue-600/10 transition-opacity duration-700 group-hover:opacity-100"></div>
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none grayscale">
              <img src="/img/Negambo_Beach.png" loading="lazy" className="w-full h-full object-cover" alt="" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-black text-white mb-8 leading-tight font-playfair">
                Experience Sri Lanka in Your Own <br />
                <span className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">Personal Way.</span>
              </h2>
              <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
                Tell us your preferences, and we will design a personalized itinerary just for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/tours" className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg transition-all shadow-xl shadow-blue-500/20 hover:scale-105 active:scale-95">
                  Start Your Journey
                </a>
                <a href="/contact" className="px-10 py-5 bg-white hover:bg-slate-100 text-slate-900 rounded-2xl font-black text-lg transition-all hover:scale-105 active:scale-95">
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
