import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "أمينة ب.",
      wilaya: "الجزائر العاصمة",
      text: "عانيت من القولون لسنوات وجربت كل شيء. صدقوني هذه الخلطة ريحتني من الانتفاخ والغازات من أول أسبوع. أنصح بها بشدة!",
      rating: 5
    },
    {
      name: "كريم م.",
      wilaya: "وهران",
      text: "التوصيل كان سريع جدا والمنتج فعلا طبيعي ومريح جدا للمعدة. كنت نعاني من صعوبة فالهضم بصح الحمد لله ذرك راني غاية.",
      rating: 5
    },
    {
      name: "سعاد ر.",
      wilaya: "سطيف",
      text: "الذوق تاعها مليح وتهدئ الأعصاب مليح قبل النوم. القولون العصبي نقص عليا بزاف منذ أن بدأت شربها.",
      rating: 5
    }
  ];

  return (
    <section className="section bg-gradient-soft">
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--surface)', padding: '8px 24px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)', marginBottom: '16px', boxShadow: 'var(--shadow-sm)' }}>
            <span style={{ color: '#F59E0B', display: 'flex' }}><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></span>
             ردود أفعال حقيقية
          </div>
          <h2 style={{ fontSize: '2.4rem', color: 'var(--primary-dark)', marginBottom: '16px' }}>
            آراء عملائنا الكرام
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)' }}>أكثر من <span style={{ fontWeight: '700', color: 'var(--primary)' }}>1000 عميل</span> جرب المنتج واستفاد منه.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {reviews.map((review, index) => (
            <div key={index} className="premium-card fade-in-up" style={{ 
              animationDelay: `${index * 0.2}s`,
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: 'white'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{ display: 'flex', color: '#F59E0B' }}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: '700', backgroundColor: 'rgba(61, 106, 76, 0.1)', padding: '4px 10px', borderRadius: 'var(--radius-full)' }}>
                  <CheckCircle size={14} /> مشتري مؤكد
                </div>
              </div>
              
              <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '24px', fontStyle: 'normal', lineHeight: '1.7', flex: 1 }}>
                "{review.text}"
              </p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', fontWeight: '800' }}>
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ fontWeight: '800', color: 'var(--primary-dark)', fontSize: '1.1rem', margin: '0 0 4px' }}>{review.name}</h4>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{review.wilaya}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
