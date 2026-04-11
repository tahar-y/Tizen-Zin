import React from "react";
import { ShieldCheck, ArrowDown, Star, Sparkles } from "lucide-react";
import heroProductImg from "../assets/hero-product.png";

const Hero = ({ onOrderClick }) => {
  return (
    <section
      className="section bg-gradient-soft"
      style={{ paddingTop: "40px", paddingBottom: "60px", overflow: "hidden" }}
    >
      {/* Abstract Background Shapes */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: "40vh",
          height: "40vh",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.08) 0%, rgba(212,175,55,0) 70%)",
          zIndex: 0,
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "-5%",
          width: "50vh",
          height: "50vh",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(61,106,76,0.06) 0%, rgba(61,106,76,0) 70%)",
          zIndex: 0,
        }}
      ></div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "row-reverse",
            alignItems: "center",
            gap: "48px",
            flexWrap: "wrap",
          }}
        >
          {/* Text Content */}
          <div className="hero-text fade-in-up" style={{ flex: "1 1 500px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <span className="badge-pill">
                <Sparkles size={16} /> خلطة طبيعية %100
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  backgroundColor: "#FFF",
                  padding: "6px 12px",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid var(--border)",
                  fontSize: "0.9rem",
                  fontWeight: "600",
                  color: "var(--text-main)",
                }}
              >
                <Star size={14} fill="#F59E0B" color="#F59E0B" /> 4.9/5 تقييم
                العملاء
              </div>
            </div>

            <h1
              style={{
                fontSize: "3rem",
                fontWeight: "800",
                lineHeight: "1.2",
                marginBottom: "20px",
                letterSpacing: "-0.5px",
              }}
            >
              وداعاً لآلام القولون والانتفاخ.. <br />
              <span style={{ color: "var(--primary)" }}>
                عُد لحياة أكثر راحة وهدوء
              </span>
            </h1>

            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "1.25rem",
                marginBottom: "32px",
                maxWidth: "90%",
                lineHeight: "1.8",
              }}
            >
              خلطة "Tisane Zen" العشبية مصممة خصيصاً لتهدئة تشنجات المعدة، تخفيف
              الغازات، وتحسين الهضم بشكل ملحوظ من الكوب الأول.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                marginBottom: "36px",
                backgroundColor: "white",
                padding: "16px 24px",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
                display: "inline-flex",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "1rem",
                    color: "var(--text-light)",
                    textDecoration: "line-through",
                    marginBottom: "-4px",
                  }}
                >
                  2200 د.ج
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "2.5rem",
                      fontWeight: "800",
                      color: "var(--primary-dark)",
                      lineHeight: "1",
                    }}
                  >
                    1600
                  </span>
                  <span
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: "700",
                      color: "var(--primary)",
                    }}
                  >
                    د.ج
                  </span>
                </div>
              </div>
              <div
                style={{
                  width: "1px",
                  height: "40px",
                  backgroundColor: "var(--border)",
                }}
              ></div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <span
                  style={{
                    backgroundColor: "#FEF2F2",
                    color: "#DC2626",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.85rem",
                    fontWeight: "700",
                  }}
                >
                  وفر 600 د.ج 🔥
                </span>
                <span
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-main)",
                    fontWeight: "600",
                  }}
                >
                  عرض محدود جداً
                </span>
              </div>
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <button
                onClick={onOrderClick}
                className="btn btn-primary anim-pulse-green"
                style={{
                  width: "100%",
                  maxWidth: "380px",
                  padding: "20px",
                  fontSize: "1.25rem",
                }}
              >
                اطلب الآن وادفع عند الاستلام
              </button>
            </div>
          </div>

          {/* Image Content */}
          <div
            className="hero-image fade-in-up"
            style={{
              flex: "1 1 400px",
              animationDelay: "0.2s",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0) 50%, rgba(253,251,247,0.8) 100%)",
                zIndex: 1,
                pointerEvents: "none",
              }}
            ></div>
            <img
              src={heroProductImg}
              alt="عشبة راحة القولون تيزان زان"
              className="float-anim"
              style={{
                width: "100%",
                maxWidth: "480px",
                margin: "0 auto",
                display: "block",
                filter: "drop-shadow(0 20px 30px rgba(42,76,54,0.15))",
              }}
            />
            {/* Floating feature item */}
            <div
              className="glass-card float-anim"
              style={{
                position: "absolute",
                top: "10%",
                right: "0",
                padding: "12px 20px",
                animationDelay: "1s",
                borderRadius: "var(--radius-full)",
                zIndex: 2,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontWeight: "700",
                  color: "var(--primary-dark)",
                  fontSize: "0.9rem",
                }}
              >
                🌿 جودة ممتازة
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
