import React from 'react';
import { Leaf, Sparkles, Droplet } from 'lucide-react';

const SolutionSection = () => {
  return (
    <section className="section bg-gradient-dark" style={{ color: 'white', position: 'relative' }}>
      
      {/* Background patterns */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.05, backgroundImage: 'radial-gradient(circle at 20px 20px, rgba(255,255,255,1) 2px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="glass-card" style={{ 
          background: 'rgba(255, 255, 255, 0.05)', 
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          textAlign: 'center' 
        }}>
          
          <div style={{ backgroundColor: 'rgba(212, 175, 55, 0.2)', padding: '16px', borderRadius: '50%', marginBottom: '24px' }}>
            <Leaf size={48} color="var(--accent)" className="float-anim" />
          </div>
          
          <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '20px' }}>
            الطبيعة تقدم لك <span style={{ color: 'var(--accent)' }}>الحل الأمثل</span>
          </h2>
          
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.85)', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto 40px' }}>
            وداعاً للمسكنات الكيميائية المؤقتة! لقد جمعنا لك أفضل ما جادت به الطبيعة في خلطة <strong>"Tisane Zen"</strong> الحصرية. 
            أعشاب علاجية مختارة بدقة تعمل كالسحر لتهدئة تهيج القولون وإعادة التوازن لجهازك الهضمي من الكوب الأول.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px 24px', borderRadius: 'var(--radius-full)' }}>
              <Sparkles size={20} color="var(--accent)" />
              <span style={{ fontWeight: '700' }}>مكونات طبيعية %100</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px 24px', borderRadius: 'var(--radius-full)' }}>
              <Droplet size={20} color="var(--accent)" />
              <span style={{ fontWeight: '700' }}>سريعة الامتصاص والمفعول</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px 24px', borderRadius: 'var(--radius-full)' }}>
              <Leaf size={20} color="var(--accent)" />
              <span style={{ fontWeight: '700' }}>بدون آثار جانبية</span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
