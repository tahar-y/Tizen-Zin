import React from 'react';
import { CheckCircle2, Coffee, Clock, HeartPulse, Wind, Star, ShieldCheck, ThumbsUp, AlertCircle } from 'lucide-react';

const ProductDetails = () => {
  return (
    <section className="section bg-white">
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.4rem', color: 'var(--primary-dark)', marginBottom: '16px' }}>
            كل ما تحتاجه لراحة <span style={{ color: 'var(--primary)' }}>القولون</span>
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)' }}>اكتشف سر الراحة الطبيعية لحياة أفضل</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'stretch' }}>
          
          {/* Benefits List */}
          <div className="premium-card" style={{ flex: '1 1 400px', margin: 0, borderTop: '4px solid var(--primary)' }}>
            <h3 style={{ fontSize: '1.6rem', color: 'var(--primary-dark)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <HeartPulse color="var(--accent)" /> الفوائد
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <CheckCircle2 size={24} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  تهدّي المغص وآلام البطن
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <CheckCircle2 size={24} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  تنقص الانتفاخ والغازات
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <CheckCircle2 size={24} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  تساعد على الهضم
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <CheckCircle2 size={24} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  تريح الأمعاء وتقلل التقلصات
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <CheckCircle2 size={24} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  تعطي إحساس بالراحة بعد الأكل
                </span>
              </li>
            </ul>
          </div>

          {/* Features List */}
          <div className="premium-card" style={{ flex: '1 1 400px', margin: 0, borderTop: '4px solid var(--accent)' }}>
            <h3 style={{ fontSize: '1.6rem', color: 'var(--primary-dark)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Star color="var(--accent)" /> مميزات مهمة
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <ShieldCheck size={24} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  بدون مواد كيميائية
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <ThumbsUp size={24} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  آمنة للاستعمال اليومي (باعتدال)
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <Coffee size={24} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  طعمها مريح وخفيفة على المعدة
                </span>
              </li>
            </ul>

            {/* Advice */}
            <div style={{ marginTop: '32px', backgroundColor: 'rgba(212, 175, 55, 0.1)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
               <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-dark)', marginBottom: '12px', fontSize: '1.1rem' }}>
                 <AlertCircle size={20} color="var(--accent)" /> نصيحة للزبون:
               </h4>
               <p style={{ margin: 0, fontSize: '1rem', color: 'var(--text-main)', lineHeight: '1.6', fontWeight: '600' }}>
                 "إذا كنت تعاني من النفخة أو ألم في البطن خاصة بعد الأكل، هذه التيزانة تساعدك ترتاح بشكل طبيعي"
               </p>
            </div>
          </div>

          {/* How to use */}
          <div className="premium-card" style={{ flex: '1 1 100%', backgroundColor: 'var(--primary-dark)', color: 'white', margin: 0 }}>
            <h3 style={{ fontSize: '1.6rem', color: 'var(--accent)', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Coffee color="white" /> طريقة الاستعمال
            </h3>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
               <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                   <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0, fontWeight: 'bold' }}>1</div>
                   <span style={{ fontSize: '1.1rem', color: 'white' }}>ملعقة كبيرة في ماء ساخن</span>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                   <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0, fontWeight: 'bold' }}>2</div>
                   <span style={{ fontSize: '1.1rem', color: 'white' }}>تُترك من 5 إلى 10 دقائق</span>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                   <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0, fontWeight: 'bold' }}>3</div>
                   <span style={{ fontSize: '1.1rem', color: 'white' }}>تُشرب بعد الأكل</span>
                 </div>
               </div>

               <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.05)', padding: '24px', borderRadius: 'var(--radius-md)' }}>
                 <p style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '1.1rem', color: 'var(--accent)', marginBottom: '12px', fontWeight: 'bold' }}>
                   <CheckCircle2 size={24} color="var(--accent)" style={{ flexShrink: 0 }} />
                   <span style={{marginTop: '-2px'}}>ملاحظات إضافية</span>
                 </p>
                 <ul style={{ margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', color: 'rgba(255,255,255,0.9)' }}>
                       <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%', display: 'inline-block' }}></span>
                       "مناسبة للاستعمال اليومي وبأمان"
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', color: 'rgba(255,255,255,0.9)' }}>
                       <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%', display: 'inline-block' }}></span>
                       "جربها وارتاح من مشاكل القولون بطريقة طبيعية!"
                    </li>
                 </ul>
               </div>
            </div>
            
          </div>

        </div>

      </div>
    </section>
  );
};

export default ProductDetails;
