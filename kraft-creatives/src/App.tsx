import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Mail, MapPin, Clock, Phone, Palette, Users, Award, Target, Lightbulb, Star, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Enhanced Scout branding removal - more aggressive
    const removeScoutBranding = () => {
      // More comprehensive Scout selectors
      const scoutSelectors = [
        '[data-scout-element]',
        '.scout-branding',
        '.scout-watermark',
        '[href*="scout.new"]',
        '[href*="scout.site"]',
        '[id*="scout"]',
        '[class*="scout"]',
        '[id*="built-by"]',
        '[class*="built-by"]',
        '[id*="powered-by"]',
        '[class*="powered-by"]',
        '[id*="watermark"]',
        '[class*="watermark"]',
        '[id*="branding"]',
        '[class*="branding"]',
        '#built-by-scout'
      ];
      
      scoutSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          if (el) {
            el.remove();
          }
        });
      });
      
      // Remove any small floating elements that might be Scout buttons
      const allElements = document.querySelectorAll('*');
      allElements.forEach(el => {
        const text = el.textContent?.toLowerCase() || '';
        const id = el.id?.toLowerCase() || '';
        const className = el.className?.toString().toLowerCase() || '';
        
        // Check for Scout-related content
        if (
          text.includes('built by scout') ||
          text.includes('powered by scout') ||
          text.includes('scout.new') ||
          text.includes('scout.site') ||
          id.includes('scout') ||
          className.includes('scout') ||
          id.includes('built-by') ||
          className.includes('built-by')
        ) {
          el.remove();
        }
        
        // Remove small fixed/absolute positioned elements that might be buttons
        const styles = window.getComputedStyle(el);
        if (
          (styles.position === 'fixed' || styles.position === 'absolute') &&
          (styles.bottom && parseInt(styles.bottom) < 100) &&
          (styles.right && parseInt(styles.right) < 100) &&
          (el as HTMLElement).offsetWidth < 200 &&
          (el as HTMLElement).offsetHeight < 100
        ) {
          // Check if it contains suspicious content or links
          const links = el.querySelectorAll('a');
          links.forEach(link => {
            if (link.href && (link.href.includes('scout') || link.textContent?.toLowerCase().includes('scout'))) {
              el.remove();
            }
          });
        }
      });
      
      // Remove any style tags that might re-add Scout elements
      const styleTags = document.querySelectorAll('style');
      styleTags.forEach(style => {
        if (style.textContent?.includes('#built-by-scout') || style.textContent?.includes('scout')) {
          style.remove();
        }
      });
    };

    // Run Scout removal more frequently and aggressively
    removeScoutBranding();
    
    // Run every 500ms to catch any dynamically added elements
    const interval = setInterval(removeScoutBranding, 500);
    
    // Run after various delays to catch late-loading elements
    setTimeout(removeScoutBranding, 1000);
    setTimeout(removeScoutBranding, 2000);
    setTimeout(removeScoutBranding, 3000);
    setTimeout(removeScoutBranding, 5000);
    setTimeout(removeScoutBranding, 10000);
    
    // Also run on DOM mutations
    const observer_mutations = new MutationObserver(removeScoutBranding);
    observer_mutations.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeOldValue: true
    });

    return () => {
      observer.disconnect();
      observer_mutations.disconnect();
      clearInterval(interval);
    };
  }, []);
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Chat Widget Container */}
      <div id="n8n-chat"></div>
      
      <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-background/80 nav-blur border-b animate-slide-in-down">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="font-bold text-xl animate-fade-in-left flex items-center">
              <img 
                src="/kraft-logo.png" 
                alt="Kraft Creatives" 
                className="h-8 w-auto md:h-10 lg:h-12 hover:scale-105 transition-transform duration-300"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
              />
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 animate-fade-in-right">
              <button onClick={() => scrollToSection('about')} className="hover:text-primary transition-all duration-300 hover:scale-105">About</button>
              <button onClick={() => scrollToSection('services')} className="hover:text-primary transition-all duration-300 hover:scale-105">Services</button>
              <button onClick={() => scrollToSection('testimonials')} className="hover:text-primary transition-all duration-300 hover:scale-105">Testimonials</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-primary transition-all duration-300 hover:scale-105">Contact</button>
              <Button onClick={() => scrollToSection('contact')} className="btn-hover hover-lift">Get Started</Button>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X size={24} style={{ color: '#F7941E' }} />
              ) : (
                <Menu size={24} style={{ color: '#F7941E' }} />
              )}
            </button>
          </div>
          
          {/* Mobile Navigation Menu */}
          <div className={`md:hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}>
            <div className="px-4 py-6 space-y-4 bg-black/90 backdrop-blur-md rounded-lg mt-2">
              <button 
                onClick={() => { scrollToSection('about'); setMobileMenuOpen(false); }} 
                className="block w-full text-left py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-300"
                style={{ color: '#FFFFFF' }}
              >
                About
              </button>
              <button 
                onClick={() => { scrollToSection('services'); setMobileMenuOpen(false); }} 
                className="block w-full text-left py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-300"
                style={{ color: '#FFFFFF' }}
              >
                Services
              </button>
              <button 
                onClick={() => { scrollToSection('testimonials'); setMobileMenuOpen(false); }} 
                className="block w-full text-left py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-300"
                style={{ color: '#FFFFFF' }}
              >
                Testimonials
              </button>
              <button 
                onClick={() => { scrollToSection('contact'); setMobileMenuOpen(false); }} 
                className="block w-full text-left py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-300"
                style={{ color: '#FFFFFF' }}
              >
                Contact
              </button>
              <Button 
                onClick={() => { scrollToSection('contact'); setMobileMenuOpen(false); }} 
                className="w-full mt-4 btn-hover"
                style={{ backgroundColor: '#F7941E', borderColor: '#F7941E', color: '#FFFFFF' }}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full hover-glow animate-fade-in" style={{ backgroundColor: 'rgba(247, 148, 30, 0.1)', color: '#F7941E' }}>
              <Palette size={16} className="icon-bounce" style={{ color: '#F7941E' }} />
              A Brand Experience Agency
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-in-up">
              We <span className="animate-pulse-custom" style={{ color: '#F7941E' }}>Craft</span><br />
              Unforgettable Brand<br />
              <span className="gradient-text" style={{ background: 'linear-gradient(-45deg, #F7941E, #FF8C00, #FFA500, #F7941E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '400% 400%' }}>Experiences</span>
            </h1>
            
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in-up delay-200" style={{ color: '#BFBFBF' }}>
              We're more than an agency; we're your partners in building powerful brand connections. 
              Kraft Creatives designs, fabricates, and activates holistic experiences – from strategic 
              branding and impactful merchandise to bespoke environments and seamless events.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up delay-300">
              <Button size="lg" className="text-base px-8 btn-hover hover-lift group" style={{ backgroundColor: '#F7941E', borderColor: '#F7941E', color: '#FFFFFF' }} onClick={() => scrollToSection('contact')}>
                Get Started <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
              </Button>
              <Button variant="outline" size="lg" className="text-base px-8 hover-lift" onClick={() => scrollToSection('contact')}>
                Contact Us
              </Button>
            </div>
            
            <div className="text-center animate-fade-in delay-400">
              <p className="text-sm mb-4" style={{ color: '#BFBFBF' }}>BEYOND THE LOGO. BEYOND THE EVENT.</p>
              <p className="text-base font-medium" style={{ color: '#FFFFFF' }}>We craft holistic journeys that start with your identity and unfold everywhere.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bold Statement Section */}
      <section className="py-20 bg-black text-white reveal">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-5xl md:text-7xl lg:text-9xl font-black mb-8 animate-fade-in-up">
              WE TURN<br />
              <span className="text-primary animate-float">HEADS</span>
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              <div className="w-1 h-20 bg-primary hidden md:block animate-scale-in delay-200"></div>
              <div className="max-w-2xl animate-fade-in-right delay-300">
                <p className="text-xl md:text-2xl font-medium mb-4 text-gray-300">
                  MAKE SOMETHING THAT<br />
                  NOT ONLY TURNS HEADS
                </p>
                <p className="text-3xl md:text-4xl font-bold text-primary gradient-text">
                  BUT TURNS SOULS AS WELL
                </p>
              </div>
            </div>
            <Button size="lg" className="mt-12 btn-hover hover-lift animate-fade-in delay-500" variant="secondary" onClick={() => scrollToSection('contact')}>
              Get Started
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30 reveal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-5xl font-bold mb-4 animate-fade-in-up">A UNIVERSE OF IMPACT</h3>
            <p className="text-lg animate-fade-in delay-200" style={{ color: '#BFBFBF' }}>"Brands bold enough to make audiences stop and stare. Together, we Kraft attention into loyalty."</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="text-center animate-scale-in delay-300 hover-scale">
              <div className="text-4xl md:text-6xl font-black mb-2 animate-pulse-custom" style={{ color: '#F7941E' }}>300+</div>
              <div className="text-lg font-medium" style={{ color: '#FFFFFF' }}>PROJECTS COMPLETED</div>
            </div>
            <div className="text-center animate-scale-in delay-400 hover-scale">
              <div className="text-4xl md:text-6xl font-black mb-2 animate-pulse-custom" style={{ color: '#F7941E' }}>80+</div>
              <div className="text-lg font-medium" style={{ color: '#FFFFFF' }}>CLIENTS SERVED</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-20 reveal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">Trusted By <span style={{ color: '#F7941E' }}>Leading Brands</span></h2>
            <p className="text-lg animate-fade-in delay-200" style={{ color: '#BFBFBF' }}>We've had the privilege to work with some of Pakistan's most respected organizations</p>
          </div>
          
          {/* Marquee Container for Logos */}
          <div className="marquee-container logo-marquee">
            <div className="marquee-content">
              {/* First Set of Logos */}
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/formite.png" alt="Formite" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/house-of-habib.png" alt="House of Habib" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/beaconhouse.png" alt="Beaconhouse School System" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/ary-digital.png" alt="ARY Digital Network" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/brentwood.png" alt="Brentwood Signature 27" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/fresh-one.png" alt="Fresh One" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/tbh.png" alt="TBH" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/chunky-monkey.png" alt="Chunky Monkey" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/al-khidmat.png" alt="Al Khidmat Foundation Pakistan" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/city-school.png" alt="The City School" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/moltyfoam.png" alt="MoltyFoam" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/kia.png" alt="KIA" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/federal-urdu.png" alt="Federal Urdu University" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/qist-bazaar.png" alt="Qist Bazaar" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/priceoye.png" alt="Priceoye.pk" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/ubl-insurers.png" alt="UBL Insurers" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/pakistan-embassy-korea.png" alt="Embassy of Pakistan in Korea" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/platinum-steel.png" alt="Platinum Steel" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/phma.png" alt="PHMA - Pakistan Hosiery Manufacturers Association" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              {/* Duplicate Set for Seamless Loop */}
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/formite.png" alt="Formite" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/house-of-habib.png" alt="House of Habib" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/beaconhouse.png" alt="Beaconhouse School System" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/ary-digital.png" alt="ARY Digital Network" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/brentwood.png" alt="Brentwood Signature 27" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/fresh-one.png" alt="Fresh One" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/tbh.png" alt="TBH" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/chunky-monkey.png" alt="Chunky Monkey" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/al-khidmat.png" alt="Al Khidmat Foundation Pakistan" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
              
              <div className="logo-item">
                <div className="flex items-center justify-center p-4 bg-card rounded-lg border hover-lift floating-logo">
                  <img src="/logos/city-school.png" alt="The City School" className="h-12 w-auto object-contain filter brightness-90 hover:brightness-100 transition-all duration-300" loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 reveal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">Our <span className="gradient-text" style={{ color: '#F7941E' }}>Services</span></h2>
            <p className="text-lg max-w-2xl mx-auto animate-fade-in delay-200" style={{ color: '#BFBFBF' }}>
              We transform your brand story into tangible moments that resonate, engage, and inspire.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-all duration-300 card-hover animate-fade-in-up delay-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 hover-scale">
                  <Target className="text-primary icon-bounce" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#FFFFFF' }}>Stall Fabrication</h3>
                <p style={{ color: '#BFBFBF' }}>
                  We design and build custom stalls that bring your brand to life. Perfect for exhibitions, 
                  trade shows, and brand activations—delivered with creativity and precision.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2 hover:border-primary transition-all duration-300 card-hover animate-fade-in-up delay-400">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 hover-scale">
                  <Palette className="text-primary icon-bounce" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#FFFFFF' }}>Branding</h3>
                <p style={{ color: '#BFBFBF' }}>
                  We craft powerful and creative brand identities that stand out and connect with your audience. 
                  From design and execution to brand guidelines and strategy.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2 hover:border-primary transition-all duration-300 card-hover animate-fade-in-up delay-500">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 hover-scale">
                  <Users className="text-primary icon-bounce" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#FFFFFF' }}>Event Management</h3>
                <p style={{ color: '#BFBFBF' }}>
                  We plan and execute events that inspire. From corporate meets to exhibitions to trade shows, 
                  we manage every detail to deliver smooth, impactful experiences.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2 hover:border-primary transition-all duration-300 card-hover animate-fade-in-up delay-600">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 hover-scale">
                  <Lightbulb className="text-primary icon-bounce" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#FFFFFF' }}>3D Designing</h3>
                <p style={{ color: '#BFBFBF' }}>
                  Our 3D modeling service creates captivating advertising campaigns with stunning realism, 
                  from stall designs to gondolas to shop interiors.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2 hover:border-primary transition-all duration-300 card-hover animate-fade-in-up delay-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 hover-scale">
                  <Award className="text-primary icon-bounce" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#FFFFFF' }}>Signages</h3>
                <p style={{ color: '#BFBFBF' }}>
                  We design and produce impactful signage that enhances visibility and reinforces your brand identity. 
                  From indoor displays to outdoor installations.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2 hover:border-primary transition-all duration-300 card-hover animate-fade-in-up delay-400">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 hover-scale">
                  <Star className="text-primary icon-bounce" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#FFFFFF' }}>Corporate Gifting</h3>
                <p style={{ color: '#BFBFBF' }}>
                  We curate thoughtful and customized corporate gifts that strengthen business relationships 
                  and enhance brand recall with a creative touch.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/30 reveal">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">About <span style={{ color: '#F7941E' }}>Us</span></h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-left delay-200">
                <h3 className="text-2xl font-bold mb-6" style={{ color: '#FFFFFF' }}>Who Are We</h3>
                <p className="mb-6 leading-relaxed" style={{ color: '#BFBFBF' }}>
                  KRAFT CREATIVES is a brand experience agency providing vast services to make your brand memorable, 
                  trusted and a name on which people can rely. We have strategic, creative and technical expertise to 
                  offer end-to-end solutions including Designing, Branding, event management, fabrication, and more.
                </p>
                <p className="leading-relaxed" style={{ color: '#BFBFBF' }}>
                  We provide creative solutions to marketing needs and understand your business needs, providing 
                  solutions with our wide range of services. We'll do all the hard work to make your brand successful 
                  as we believe, that your success is our success.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 animate-fade-in-right delay-300">
                <div className="text-center p-6 bg-background rounded-lg border hover-lift animate-scale-in delay-400">
                  <Target className="text-primary mx-auto mb-3 icon-bounce" size={32} />
                  <h4 className="font-bold mb-2" style={{ color: '#FFFFFF' }}>QUALITY</h4>
                  <p className="text-sm" style={{ color: '#BFBFBF' }}>Excellence in every project</p>
                </div>
                <div className="text-center p-6 bg-background rounded-lg border hover-lift animate-scale-in delay-500">
                  <Lightbulb className="text-primary mx-auto mb-3 icon-bounce" size={32} />
                  <h4 className="font-bold mb-2" style={{ color: '#FFFFFF' }}>INNOVATION</h4>
                  <p className="text-sm" style={{ color: '#BFBFBF' }}>Creative solutions</p>
                </div>
                <div className="text-center p-6 bg-background rounded-lg border hover-lift animate-scale-in delay-600">
                  <Users className="text-primary mx-auto mb-3 icon-bounce" size={32} />
                  <h4 className="font-bold mb-2" style={{ color: '#FFFFFF' }}>SERVICE</h4>
                  <p className="text-sm" style={{ color: '#BFBFBF' }}>Customer-focused approach</p>
                </div>
                <div className="text-center p-6 bg-background rounded-lg border hover-lift animate-scale-in delay-700">
                  <Award className="text-primary mx-auto mb-3 icon-bounce" size={32} />
                  <h4 className="font-bold mb-2" style={{ color: '#FFFFFF' }}>VALUE</h4>
                  <p className="text-sm" style={{ color: '#BFBFBF' }}>Best return on investment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 reveal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">What Our <span style={{ color: '#F7941E' }}>Clients Say</span></h2>
          </div>
          
          {/* Marquee Container for Testimonials */}
          <div className="marquee-container testimonial-marquee">
            <div className="marquee-content-right">
              {/* First Set of Testimonials */}
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-all card-hover h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current animate-pulse-custom" size={14} style={{ animationDelay: `${i * 0.1}s` }} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "We have been working with Kraft Creatives for quite some time, after doing multiple projects with them we can say that Kraft Creatives is your go-to agency for a wide range of services."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>FORMITE</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-shadow h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={14} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "We need fast and timely execution for our events and branding and Kraft Creatives never disappointed."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>City School</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-shadow h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={14} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "Kraft Creatives professional attitude helped us in catering our delegation of traders from Korea. Everyone was happy and appreciated the quality of work."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>Korean Embassy Pakistan</div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Additional Testimonials for variety */}
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-shadow h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={14} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "Outstanding creative solutions and flawless execution. Their team brings brands to life with remarkable attention to detail."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>Beaconhouse School System</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-shadow h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={14} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "Kraft Creatives delivered beyond our expectations. Their innovative approach helped us stand out in the market."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>ARY Digital Network</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-shadow h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={14} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "Professional service from start to finish. They understand our brand vision and execute it perfectly every time."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>House of Habib</div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Duplicate Set for Seamless Loop */}
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-all card-hover h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current animate-pulse-custom" size={14} style={{ animationDelay: `${i * 0.1}s` }} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "We have been working with Kraft Creatives for quite some time, after doing multiple projects with them we can say that Kraft Creatives is your go-to agency for a wide range of services."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>FORMITE</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-shadow h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={14} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "We need fast and timely execution for our events and branding and Kraft Creatives never disappointed."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>City School</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="testimonial-item">
                <Card className="border-2 hover:shadow-lg transition-shadow h-full card">
                  <CardContent className="p-5 card-content">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={14} />
                      ))}
                    </div>
                    <p style={{ color: '#BFBFBF' }}>
                      "Kraft Creatives professional attitude helped us in catering our delegation of traders from Korea. Everyone was happy and appreciated the quality of work."
                    </p>
                    <div className="font-bold mt-auto" style={{ color: '#F7941E' }}>Korean Embassy Pakistan</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white reveal">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Have a really <span className="text-primary gradient-text">great idea?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-200">
            <Button size="lg" variant="secondary" className="btn-hover hover-lift" onClick={() => scrollToSection('contact')}>
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black hover-lift" onClick={() => scrollToSection('contact')}>
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30 reveal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">Get In <span style={{ color: '#F7941E' }}>Touch</span></h2>
            <p className="text-lg animate-fade-in delay-200" style={{ color: '#BFBFBF' }}>Ready to transform your brand? Let's start the conversation.</p>
          </div>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8 animate-fade-in-left delay-300">
              <div className="flex items-start gap-4 hover-lift">
                <MapPin className="text-primary mt-1 icon-bounce" size={24} />
                <div>
                  <h4 className="font-bold mb-2" style={{ color: '#FFFFFF' }}>Address</h4>
                  <p style={{ color: '#BFBFBF' }}>
                    A-7 Dashtiyar Centre, Main University Road,<br />
                    Gulshan-e-Iqbal Block 13-A, Karachi
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 hover-lift">
                <Phone className="text-primary mt-1 icon-bounce" size={24} />
                <div>
                  <h4 className="font-bold mb-2" style={{ color: '#FFFFFF' }}>Phone</h4>
                  <p style={{ color: '#BFBFBF' }}>0316 1119722</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 hover-lift">
                <Mail className="text-primary mt-1 icon-bounce" size={24} />
                <div>
                  <h4 className="font-bold mb-2" style={{ color: '#FFFFFF' }}>Email</h4>
                  <p style={{ color: '#BFBFBF' }}>info@kraftcreatives.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 hover-lift">
                <Clock className="text-primary mt-1 icon-bounce" size={24} />
                <div>
                  <h4 className="font-bold mb-2" style={{ color: '#FFFFFF' }}>Hours</h4>
                  <p style={{ color: '#BFBFBF' }}>Monday to Saturday<br />10:00 AM to 6:00 PM</p>
                </div>
              </div>
            </div>
            
            <Card className="border-2 card-hover animate-fade-in-right delay-400">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6" style={{ color: '#FFFFFF' }}>Let's Build Something Amazing</h3>
                <form className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      placeholder="Project Type" 
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <textarea 
                      placeholder="Tell us about your project..." 
                      rows={4}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    ></textarea>
                  </div>
                  <Button className="w-full btn-hover hover-lift group" size="lg">
                    Send Message <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4 animate-fade-in">
            <img 
              src="/kraft-logo.png" 
              alt="Kraft Creatives" 
              className="h-12 w-auto hover:scale-105 transition-transform duration-300"
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="mb-4 animate-fade-in delay-100" style={{ color: '#BFBFBF' }}>
            Building powerful brand connections since day one.
          </p>
          <p className="text-sm animate-fade-in delay-200" style={{ color: '#BFBFBF' }}>
            © 2025. All rights reserved. Powered by{' '}
            <a 
              href="https://haxxcelsolutions.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:underline transition-colors duration-300" 
              style={{ color: '#F7941E' }}
            >
              Haxxcel Solutions
            </a>
          </p>
        </div>
      </footer>
    </div>
    </>
  );
}
