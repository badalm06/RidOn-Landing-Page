import { useState } from 'react';
import { Menu, X, Smartphone, Car, Clock, Shield, DollarSign, Star, Zap, MapPin, CreditCard, Users, TrendingUp, Headphones, ChevronDown } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<'rider' | 'driver'>('rider');
  const [email, setEmail] = useState('');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for email submission
    console.log('Email submitted:', email);
    alert('Thanks for your interest! We\'ll keep you updated.');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Car className="h-8 w-8 text-teal-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">RidOn</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-teal-600 transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-gray-700 hover:text-teal-600 transition-colors">
                How it works
              </button>
              <button onClick={() => scrollToSection('screenshots')} className="text-gray-700 hover:text-teal-600 transition-colors">
                Screenshots
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-700 hover:text-teal-600 transition-colors">
                FAQ
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-teal-600 transition-colors">
                Contact
              </button>
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => scrollToSection('download')}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
              >
                Download Rider
              </button>
              <button 
                onClick={() => scrollToSection('download')}
                className="px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors"
              >
                Download Driver
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left py-2 text-gray-700 hover:text-teal-600">
                Features
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left py-2 text-gray-700 hover:text-teal-600">
                How it works
              </button>
              <button onClick={() => scrollToSection('screenshots')} className="block w-full text-left py-2 text-gray-700 hover:text-teal-600">
                Screenshots
              </button>
              <button onClick={() => scrollToSection('faq')} className="block w-full text-left py-2 text-gray-700 hover:text-teal-600">
                FAQ
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-gray-700 hover:text-teal-600">
                Contact
              </button>
              <div className="pt-4 space-y-2">
                <button onClick={() => scrollToSection('download')} className="block w-full px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700">
                  Download Rider
                </button>
                <button onClick={() => scrollToSection('download')} className="block w-full px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50">
                  Download Driver
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-50 via-white to-indigo-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Ride smarter. <span className="text-teal-600">Earn easier.</span> RidOn.
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Two apps, one mission: connect riders with trusted drivers. Download the Rider or Driver app and start moving.
              </p>

              {/* App Toggle */}
              <div className="flex justify-center lg:justify-start mb-8">
                <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
                  <button
                    onClick={() => setSelectedApp('rider')}
                    className={`px-6 py-2 rounded-md transition-colors ${
                      selectedApp === 'rider'
                        ? 'bg-teal-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Smartphone className="inline-block h-5 w-5 mr-2" />
                    Rider
                  </button>
                  <button
                    onClick={() => setSelectedApp('driver')}
                    className={`px-6 py-2 rounded-md transition-colors ${
                      selectedApp === 'driver'
                        ? 'bg-teal-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Car className="inline-block h-5 w-5 mr-2" />
                    Driver
                  </button>
                </div>
              </div>

              {/* App Store Badges */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="#download"
                  className="inline-flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <svg className="h-6 w-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  App Store
                </a>
                <a
                  href="#download"
                  className="inline-flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <svg className="h-6 w-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  Google Play
                </a>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative mx-auto max-w-md lg:max-w-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-indigo-500 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1715321835688-831f4767cf93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwYXBwJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2OTk0MDM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="RidOn App Interface"
                  className="relative rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section id="features" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why choose RidOn?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the future of ride-hailing with safety, speed, and reliability built in.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Benefit 1 */}
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-teal-50 to-white border border-teal-100 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 rounded-full mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Instant Bookings</h3>
              <p className="text-gray-600">Get a ride in minutes with our lightning-fast matching system.</p>
            </div>

            {/* Benefit 2 */}
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Safety First</h3>
              <p className="text-gray-600">Real-time tracking, driver profiles, and 24/7 in-app safety support.</p>
            </div>

            {/* Benefit 3 */}
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-full mb-4">
                <DollarSign className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Transparent Pricing</h3>
              <p className="text-gray-600">Up-front fares with no hidden fees. Pay with card, wallet, or cash.</p>
            </div>

            {/* Benefit 4 */}
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-amber-50 to-white border border-amber-100 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-600 rounded-full mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Top-Rated Service</h3>
              <p className="text-gray-600">Verified drivers with high ratings ensure a quality experience every time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rider Features Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-teal-100 text-teal-800 rounded-full mb-4">
              <Smartphone className="h-5 w-5 mr-2" />
              For Riders
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Book rides in seconds
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need for a seamless ride experience, right in your pocket.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Instant Booking</h3>
              <p className="text-gray-600 mb-4">Request a ride with just a tap. Our smart matching connects you with nearby drivers instantly.</p>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758522490602-bebf6a55fcd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjB1c2luZyUyMHNtYXJ0cGhvbmUlMjBhcHB8ZW58MXx8fHwxNzcwMDUzMTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Instant booking"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-time Tracking</h3>
              <p className="text-gray-600 mb-4">Track your driver in real-time with accurate ETAs. Share your ride status with family and friends.</p>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1677161838747-ea0190b27b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwdHJhZmZpYyUyMG5hdmlnYXRpb258ZW58MXx8fHwxNzcwMDUzMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Real-time tracking"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <CreditCard className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Multiple Payment Options</h3>
              <p className="text-gray-600 mb-4">Pay your way with credit/debit cards, digital wallets, or cash. Secure and convenient.</p>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1728044849242-516700295875?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwYXltZW50JTIwdHJhbnNhY3Rpb258ZW58MXx8fHwxNzcwMDUzMTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Multiple payment options"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Ratings & Safety</h3>
              <p className="text-gray-600">View driver ratings and profiles before your ride. Rate your experience to help our community.</p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fare Transparency</h3>
              <p className="text-gray-600">See the exact fare before you book. No surge surprises, no hidden charges.</p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Headphones className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Get help anytime with our in-app support. We're here for you around the clock.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Driver Features Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full mb-4">
              <Car className="h-5 w-5 mr-2" />
              For Drivers
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Start earning on your schedule
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Flexible hours, smart technology, and better earnings opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Driver Feature 1 */}
            <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Easy Onboarding</h3>
              <p className="text-gray-600 mb-4">Quick verification process gets you on the road fast. Upload your documents and start driving within days.</p>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1565461526658-b7bd67af12fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkcml2ZXIlMjBjYXJ8ZW58MXx8fHwxNzcwMDUzMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional driver"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>

            {/* Driver Feature 2 */}
            <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Ride Matching</h3>
              <p className="text-gray-600">AI-powered routing and navigation help you maximize earnings with efficient ride matching.</p>
            </div>

            {/* Driver Feature 3 */}
            <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Earnings Dashboard</h3>
              <p className="text-gray-600">Track your daily, weekly, and monthly earnings. View tips, bonuses, and detailed trip history.</p>
            </div>

            {/* Driver Feature 4 */}
            <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Flexible Scheduling</h3>
              <p className="text-gray-600">Drive when you want, where you want. Be your own boss with complete schedule flexibility.</p>
            </div>

            {/* Driver Feature 5 */}
            <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Safety Tools</h3>
              <p className="text-gray-600">In-app emergency button, trip sharing, and insurance protection keep you safe on every ride.</p>
            </div>

            {/* Driver Feature 6 */}
            <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Headphones className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Driver Support</h3>
              <p className="text-gray-600">Get dedicated support when you need it. Chat, call, or visit our driver hubs for assistance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-gradient-to-br from-teal-50 via-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Getting started is easy. Here's how RidOn works for riders and drivers.
            </p>
          </div>

          {/* For Riders */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
              <Smartphone className="inline-block h-6 w-6 mr-2 text-teal-600" />
              For Riders
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 text-white rounded-full text-2xl font-bold mb-4">1</div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Open & Request</h4>
                <p className="text-gray-600">Open the app, enter your destination, and request a ride with one tap.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 text-white rounded-full text-2xl font-bold mb-4">2</div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Track Your Driver</h4>
                <p className="text-gray-600">Watch your driver arrive in real-time and see their profile and vehicle details.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 text-white rounded-full text-2xl font-bold mb-4">3</div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Pay & Rate</h4>
                <p className="text-gray-600">Pay securely with your preferred method and rate your experience.</p>
              </div>
            </div>
          </div>

          {/* For Drivers */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
              <Car className="inline-block h-6 w-6 mr-2 text-indigo-600" />
              For Drivers
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-full text-2xl font-bold mb-4">1</div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Accept</h4>
                <p className="text-gray-600">Receive ride requests nearby and accept the ones that fit your route.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-full text-2xl font-bold mb-4">2</div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Pick Up</h4>
                <p className="text-gray-600">Navigate to the rider's location with our smart in-app GPS navigation.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-full text-2xl font-bold mb-4">3</div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Complete & Earn</h4>
                <p className="text-gray-600">Drop off your rider safely and get paid instantly with tips included.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots Gallery */}
      <section id="screenshots" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">See RidOn in action</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore the intuitive interface designed for seamless ride experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-teal-100 to-indigo-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <Smartphone className="h-16 w-16 mx-auto mb-4 text-teal-600" />
                  <p className="text-sm font-medium text-gray-700">Home Screen</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="h-16 w-16 mx-auto mb-4 text-indigo-600" />
                  <p className="text-sm font-medium text-gray-700">Map View</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <Clock className="h-16 w-16 mx-auto mb-4 text-purple-600" />
                  <p className="text-sm font-medium text-gray-700">Ride Tracking</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <CreditCard className="h-16 w-16 mx-auto mb-4 text-pink-600" />
                  <p className="text-sm font-medium text-gray-700">Payment</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <Users className="h-16 w-16 mx-auto mb-4 text-emerald-600" />
                  <p className="text-sm font-medium text-gray-700">Profile</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <TrendingUp className="h-16 w-16 mx-auto mb-4 text-amber-600" />
                  <p className="text-sm font-medium text-gray-700">Earnings</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <Star className="h-16 w-16 mx-auto mb-4 text-blue-600" />
                  <p className="text-sm font-medium text-gray-700">Ratings</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <Headphones className="h-16 w-16 mx-auto mb-4 text-violet-600" />
                  <p className="text-sm font-medium text-gray-700">Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What our users say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied riders and drivers using RidOn every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Testimonial 1 */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "RidOn gets me to work on time every single day. The drivers are friendly and the app is so reliable. I can't imagine using anything else!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-teal-600 font-semibold">M</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Maria Johnson</p>
                  <p className="text-sm text-gray-600">Daily Commuter</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "I've been driving for RidOn for 6 months and love the flexibility. The earnings dashboard is super clear and I get paid quickly. Highly recommend!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-indigo-600 font-semibold">D</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">David Chen</p>
                  <p className="text-sm text-gray-600">RidOn Driver</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "As a tourist, RidOn made getting around the city so easy. Real-time tracking gave me peace of mind, and the pricing was always transparent."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-emerald-600 font-semibold">S</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Sarah Williams</p>
                  <p className="text-sm text-gray-600">Traveler</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-teal-600 mb-2">50k+</div>
              <div className="text-gray-600">Active Riders</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">10k+</div>
              <div className="text-gray-600">Verified Drivers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-600 mb-2">500k+</div>
              <div className="text-gray-600">Rides Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-600 mb-2">4.8★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Download CTA Strip */}
      <section id="download" className="py-16 sm:py-24 bg-gradient-to-r from-teal-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Download the RidOn app now and experience the future of ride-hailing.
          </p>

          {/* App Selection Tabs */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-lg border-2 border-white/30 bg-white/10 p-1 backdrop-blur">
              <button
                onClick={() => setSelectedApp('rider')}
                className={`px-8 py-3 rounded-md transition-all ${
                  selectedApp === 'rider'
                    ? 'bg-white text-teal-600 shadow-lg'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <Smartphone className="inline-block h-5 w-5 mr-2" />
                Rider App
              </button>
              <button
                onClick={() => setSelectedApp('driver')}
                className={`px-8 py-3 rounded-md transition-all ${
                  selectedApp === 'driver'
                    ? 'bg-white text-indigo-600 shadow-lg'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <Car className="inline-block h-5 w-5 mr-2" />
                Driver App
              </button>
            </div>
          </div>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 bg-black text-white rounded-xl hover:bg-gray-900 transition-colors shadow-xl"
            >
              <svg className="h-8 w-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs">Download on the</div>
                <div className="text-xl font-semibold">App Store</div>
              </div>
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 bg-black text-white rounded-xl hover:bg-gray-900 transition-colors shadow-xl"
            >
              <svg className="h-8 w-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs">Get it on</div>
                <div className="text-xl font-semibold">Google Play</div>
              </div>
            </a>
          </div>

          {/* QR Code Placeholder */}
          <div className="inline-flex items-center justify-center gap-4 bg-white/10 backdrop-blur rounded-lg px-6 py-4">
            <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center">
              <div className="text-4xl">📱</div>
            </div>
            <div className="text-left">
              <p className="font-semibold">Scan to download</p>
              <p className="text-sm opacity-90">Quick access on mobile</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about RidOn.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <details className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="text-lg font-semibold text-gray-900">How do I download the RidOn app?</span>
                <ChevronDown className="h-5 w-5 text-gray-600 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-600">
                You can download the RidOn Rider or Driver app from the Apple App Store or Google Play Store. Simply search for "RidOn" and look for our official app with the car icon. The download is free!
              </p>
            </details>

            {/* FAQ 2 */}
            <details className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="text-lg font-semibold text-gray-900">What payment methods do you accept?</span>
                <ChevronDown className="h-5 w-5 text-gray-600 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-600">
                RidOn accepts credit/debit cards (Visa, Mastercard, Amex), digital wallets (Apple Pay, Google Pay), and cash payments. You can add and manage your payment methods in the app settings.
              </p>
            </details>

            {/* FAQ 3 */}
            <details className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="text-lg font-semibold text-gray-900">What are the requirements to become a RidOn driver?</span>
                <ChevronDown className="h-5 w-5 text-gray-600 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-600">
                To drive with RidOn, you must be at least 21 years old, have a valid driver's license, vehicle registration and insurance, and pass a background check. Your vehicle should be in good condition and meet local ride-sharing requirements.
              </p>
            </details>

            {/* FAQ 4 */}
            <details className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="text-lg font-semibold text-gray-900">Is RidOn safe?</span>
                <ChevronDown className="h-5 w-5 text-gray-600 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-600">
                Yes! Safety is our top priority. All drivers undergo background checks and vehicle inspections. Riders can view driver profiles and ratings before accepting a ride. We offer real-time ride tracking, trip sharing with friends/family, and 24/7 in-app emergency support.
              </p>
            </details>

            {/* FAQ 5 */}
            <details className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="text-lg font-semibold text-gray-900">How much can I earn as a RidOn driver?</span>
                <ChevronDown className="h-5 w-5 text-gray-600 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-600">
                Earnings vary based on location, hours driven, and demand. Most drivers earn between $15-$30 per hour including tips and bonuses. You can maximize earnings by driving during peak hours and accepting longer trips. Check your earnings dashboard for real-time tracking.
              </p>
            </details>

            {/* FAQ 6 */}
            <details className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="text-lg font-semibold text-gray-900">Can I schedule rides in advance?</span>
                <ChevronDown className="h-5 w-5 text-gray-600 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-600">
                Yes! You can schedule rides up to 30 days in advance through the RidOn Rider app. Simply select your pickup time when requesting a ride, and we'll match you with a driver at the scheduled time.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center mb-4">
                <Car className="h-8 w-8 text-teal-400" />
                <span className="ml-2 text-2xl font-bold">RidOn</span>
              </div>
              <p className="text-gray-400 mb-4">
                Modern, safe, and convenient ride-hailing connecting riders and drivers.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Press</a></li>
                <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Blog</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Safety</a></li>
                <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-semibold mb-4">Stay Updated</h4>
              <p className="text-gray-400 mb-4 text-sm">
                Get the latest news and updates from RidOn.
              </p>
              <form onSubmit={handleEmailSubmit} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-teal-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2026 RidOn. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Terms</a>
              <a href="mailto:support@ridon.com" className="text-gray-400 hover:text-teal-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
