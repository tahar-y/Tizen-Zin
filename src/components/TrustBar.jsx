import React from 'react';
import { Truck, CheckCircle, ShieldCheck, Users } from 'lucide-react';

const TrustBar = () => {
  return (
    <div style={{ backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '32px 0' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="icon-circle" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent)', margin: 0, flexShrink: 0 }}>
            <Truck size={28} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary-dark)', margin: '0 0 4px' }}>توصيل 58 ولاية</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>التوصيل متوفر لجميع الولايات</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="icon-circle" style={{ backgroundColor: 'rgba(61, 106, 76, 0.1)', color: 'var(--primary)', margin: 0, flexShrink: 0 }}>
            <CheckCircle size={28} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary-dark)', margin: '0 0 4px' }}>طبيعي %100</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>أعشاب طبيعية مختارة بعناية</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="icon-circle" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent)', margin: 0, flexShrink: 0 }}>
            <ShieldCheck size={28} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary-dark)', margin: '0 0 4px' }}>الدفع عند الاستلام</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>تسوق بأمان وثقة تامة</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="icon-circle" style={{ backgroundColor: 'rgba(61, 106, 76, 0.1)', color: 'var(--primary)', margin: 0, flexShrink: 0 }}>
            <Users size={28} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary-dark)', margin: '0 0 4px' }}>+1000 عميل راضٍ</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>جربها الآلاف واستفادوا منها</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TrustBar;
