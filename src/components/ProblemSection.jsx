import React from 'react';
import { AlertTriangle, Frown, Wind, Activity } from 'lucide-react';

const ProblemSection = () => {
  const problems = [
    { text: "الانتفاخ المستمر والغازات المزعجة بعد كل وجبة", icon: <Wind size={32} /> },
    { text: "آلام وتشنجات القولون العصبي التي تعيق يومك", icon: <Activity size={32} /> },
    { text: "سوء الهضم والشعور بالثقل المزعج", icon: <Frown size={32} /> },
    { text: "الإمساك المزمن وعدم انتظام حركة الأمعاء", icon: <AlertTriangle size={32} /> }
  ];

  return (
    <section className="section bg-white">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '700px', margin: '0 auto 60px' }}>
          <h2 style={{ fontSize: '2.4rem', color: 'var(--primary-dark)', marginBottom: '16px' }}>
            هل أصبحت هذه المشاكل <span style={{ color: '#E53E3E' }}>جزءاً من حياتك؟</span>
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)' }}>
            القولون العصبي ومشاكل الهضم ليست مجرد ألم مؤقت، بل هي معاناة تؤثر على مزاجك وطاقتك وإنتاجيتك اليومية.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(260px, 1fr))', gap: '32px' }}>
          {problems.map((problem, index) => (
            <div key={index} className="premium-card fade-in-up" style={{
              animationDelay: `${index * 0.15}s`,
              borderTop: '4px solid #FC8181',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <div style={{ backgroundColor: '#FFF5F5', color: '#E53E3E', padding: '16px', borderRadius: '50%', marginBottom: '20px' }}>
                {problem.icon}
              </div>
              <p style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', margin: 0, lineHeight: '1.5' }}>
                {problem.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
