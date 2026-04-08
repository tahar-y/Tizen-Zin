import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import ProductDetails from './components/ProductDetails';
import TrustBar from './components/TrustBar';
import Testimonials from './components/Testimonials';
import OrderForm from './components/OrderForm';
import { ShoppingCart } from 'lucide-react';

function App() {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past the hero
      if (window.scrollY > 400) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToOrder = () => {
    const orderSection = document.getElementById('order-section');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Premium Sticky Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        zIndex: 50,
        padding: '16px 0',
        boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: '800', fontSize: '1.6rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--primary)' }}>Zen</span> Tisane
            <span style={{ display: 'inline-block', width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%', marginLeft: '4px' }}></span>
          </div>
          <button
            onClick={scrollToOrder}
            className="btn btn-primary"
            style={{ padding: '10px 24px', fontSize: '1rem', width: 'auto' }}>
            اطلب الآن
          </button>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <Hero onOrderClick={scrollToOrder} />
        <TrustBar />
        <ProblemSection />
        <SolutionSection />
        <ProductDetails />
        <Testimonials />
        <OrderForm />
      </main>

      <footer className="bg-gradient-dark" style={{ color: 'rgba(255,255,255,0.7)', padding: '48px 0 32px', textAlign: 'center', fontSize: '0.95rem' }}>
        <div className="container">
          <div style={{ fontWeight: '800', fontSize: '1.8rem', color: 'white', marginBottom: '16px' }}>
            Zen <span style={{ color: 'var(--accent)' }}>Tisane</span>
          </div>
          <p className="mb-4" style={{ maxWidth: '500px', margin: '0 auto 24px', lineHeight: '1.8' }}>
            هذا المنتج هو خلطة عشبية طبيعية. إذا كانت لديك حالة طبية معينة أو كنت حاملاً/مرضعاً، يرجى استشارة طبيبك.
            النتائج قد تختلف من شخص لآخر.
          </p>
          <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', margin: '24px 0' }}></div>
          <p>Zen Tisane © {new Date().getFullYear()}. جميع الحقوق محفوظة.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;
