import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  CheckCircle,
  PackageOpen,
  Truck,
  Shield,
} from "lucide-react";
import { getWilayas, getCommunesForWilaya } from "../utils/cities";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz_tH5eOq3FGjOmgq_CNeQ5q9wbjMUKqY4qzw6c_n9PPuH7OWPZ56TbAMYym_sHEu2EeQ/exec";
const WEB3_KEY = "1e684a65-e71b-4a1d-b190-1c36f9f5ad30";

const QUANTITY_LABELS = {
  1: "1 عبوة — 1600 د.ج",
  2: "2 عبوتين — 2900 د.ج",
  3: "3 عبوات — 4300 د.ج (توصيل مجاني)",
};

const OrderForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    wilaya: "",
    baladiya: "",
    quantity: "1",
  });

  const [wilayaList, setWilayaList] = useState([]);
  const [baladiyaList, setBaladiyaList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setWilayaList(getWilayas());
  }, []);

  const handleWilayaChange = (e) => {
    const selectedCode = e.target.value;
    const selectedObj = wilayaList.find((w) => w.code === selectedCode);
    setFormData((prev) => ({
      ...prev,
      wilaya: selectedObj ? selectedObj.name : "",
      baladiya: "",
    }));
    setBaladiyaList(selectedCode ? getCommunesForWilaya(selectedCode) : []);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.wilaya ||
      !formData.baladiya
    ) {
      alert("الرجاء ملء جميع الحقول المطلوبة!");
      return;
    }

    const cleanedPhone = formData.phone.replace(/\s+/g, "");
    const phoneRegex = /^(05|06|07)[0-9]{8}$/;
    if (!phoneRegex.test(cleanedPhone)) {
      alert(
        "الرجاء إدخال رقم هاتف جزائري صحيح (يتكون من 10 أرقام ويبدأ بـ 05، 06 أو 07).",
      );
      return;
    }

    // Anti-spam: max 3 submissions per hour
    const now = Date.now();
    const ONE_HOUR = 60 * 60 * 1000;
    let attempts = [];

    try {
      const stored = localStorage.getItem("order_attempts");
      if (stored) attempts = JSON.parse(stored);
    } catch (_) {}

    attempts = attempts.filter((t) => now - t < ONE_HOUR);

    if (attempts.length >= 3) {
      alert("لقد تجاوزت الحد المسموح من الطلبات، حاول بعد ساعة.");
      return;
    }

    setIsSubmitting(true);

    try {
      // ── 1. Send to Google Sheets ──────────────────────────
      const sheetPromise = fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: formData.fullName,
          phone: formData.phone,
          wilaya: formData.wilaya,
          baladiya: formData.baladiya,
          quantity: formData.quantity,
        }),
      });

      // ── 2. Send email via Web3Forms ───────────────────────
      const orderDate = new Date().toLocaleString("ar-DZ");
      const quantityLabel =
        QUANTITY_LABELS[formData.quantity] || formData.quantity;

      const web3Promise = fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3_KEY,
          subject: `🛒 طلب جديد | ${formData.fullName} — ${formData.wilaya}`,
          from_name: "نظام الطلبات — Tizane Zin",
          botcheck: false,
          message: `
  🛒 طلب جديد — Tizane Zin


👤  الاسم     : ${formData.fullName}
📞  الهاتف    : ${formData.phone}
📍  الولاية   : ${formData.wilaya}
🏘️  البلدية   : ${formData.baladiya}
🛍️  الكمية    : ${quantityLabel}
📅  التاريخ   : ${orderDate}


⏳  الحالة : في الإنتظار
`,
        }),
      });

      // ── 3. Run both in parallel ───────────────────────────
      const [sheetResult, web3Result] = await Promise.allSettled([
        sheetPromise,
        web3Promise,
      ]);

      // Ensure at least one succeeded to consider the order successful
      if (
        sheetResult.status === "rejected" &&
        web3Result.status === "rejected"
      ) {
        throw new Error("Failed to submit to all endpoints");
      }

      // Record attempt and show success
      attempts.push(now);
      localStorage.setItem("order_attempts", JSON.stringify(attempts));
      setIsSuccess(true);
    } catch (error) {
      console.error("Submit error:", error);
      alert("حدث خطأ، حاول مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Success screen ─────────────────────────────────────────
  if (isSuccess) {
    return (
      <section
        id="order-section"
        className="section bg-gradient-soft"
        style={{ padding: "100px 0" }}
      >
        <div
          className="container"
          style={{ textAlign: "center", maxWidth: "600px" }}
        >
          <div
            className="glass-card fade-in-up"
            style={{
              padding: "60px 40px",
              border: "2px solid rgba(61, 106, 76, 0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(61, 106, 76, 0.1)",
                  padding: "24px",
                  borderRadius: "50%",
                }}
              >
                <CheckCircle size={64} color="var(--primary)" />
              </div>
            </div>
            <h2
              style={{
                fontSize: "2.5rem",
                color: "var(--primary-dark)",
                marginBottom: "16px",
              }}
            >
              تم استلام طلبك بنجاح ✅
            </h2>
            <p
              style={{
                fontSize: "1.4rem",
                color: "var(--text-main)",
                marginBottom: "32px",
                fontWeight: "bold",
              }}
            >
              سيتم التواصل معك قريباً
            </p>
          </div>
        </div>
      </section>
    );
  }

  // ── Order form ─────────────────────────────────────────────
  return (
    <section
      id="order-section"
      className="section"
      style={{ backgroundColor: "#F4F7F5" }}
    >
      <div className="container">
        <div
          className="glass-card"
          style={{
            padding: "0",
            overflow: "hidden",
            maxWidth: "1000px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          {/* Sidebar */}
          <div
            style={{
              flex: "1 1 400px",
              padding: "48px",
              backgroundColor: "var(--primary-dark)",
              color: "white",
            }}
          >
            <h2
              style={{
                fontSize: "2.2rem",
                color: "white",
                marginBottom: "12px",
              }}
            >
              أكمل طلبك الآن
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "1.1rem",
                marginBottom: "40px",
              }}
            >
              خطوة واحدة تفصلك عن الراحة التامة. التوصيل متوفر لجميع الولايات.
            </p>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              {[
                {
                  icon: <Truck size={24} color="var(--accent)" />,
                  title: "توصيل سريع",
                  desc: "يصلك المنتج في غضون 2-4 أيام.",
                },
                {
                  icon: <Shield size={24} color="var(--accent)" />,
                  title: "دفع آمن عند الاستلام",
                  desc: "لا تدفع أي سنتيم حتى تستلم منتجك وتتأكد منه.",
                },
                {
                  icon: <PackageOpen size={24} color="var(--accent)" />,
                  title: "ضمان الجودة",
                  desc: "منتج طبيعي ومصرح، جودته مضمونة ومجربة.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.1)",
                      padding: "12px",
                      borderRadius: "50%",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h4
                      style={{
                        color: "white",
                        fontSize: "1.1rem",
                        marginBottom: "4px",
                      }}
                    >
                      {item.title}
                    </h4>
                    <p
                      style={{
                        color: "rgba(255,255,255,0.6)",
                        fontSize: "0.9rem",
                        margin: 0,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: "40px",
                padding: "24px",
                backgroundColor: "rgba(0,0,0,0.15)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <span style={{ color: "rgba(255,255,255,0.8)" }}>
                  السعر الأصلي:
                </span>
                <span
                  style={{
                    textDecoration: "line-through",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  2200 د.ج
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                  paddingTop: "12px",
                }}
              >
                <span style={{ fontSize: "1.2rem", fontWeight: "700" }}>
                  السعر الحالي:
                </span>
                <span
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: "800",
                    color: "var(--accent)",
                  }}
                >
                  1600 د.ج
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div
            style={{
              flex: "1 1 500px",
              padding: "48px",
              backgroundColor: "white",
            }}
          >
            <form onSubmit={handleSubmit} dir="rtl">
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">
                  الاسم واللقب <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  className="form-control"
                  placeholder="أدخل اسمك الكامل"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">
                  رقم الهاتف <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="form-control"
                  placeholder=" 06 XX XX XX XX"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  maxLength="15"
                  style={{ textAlign: "left", direction: "ltr" }}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                <div className="form-group">
                  <label className="form-label" htmlFor="wilaya">
                    الولاية <span style={{ color: "red" }}>*</span>
                  </label>
                  <select
                    id="wilaya"
                    className="form-control"
                    onChange={handleWilayaChange}
                    required
                  >
                    <option value="">اختر ولايتك</option>
                    {wilayaList.map((w) => (
                      <option key={w.code} value={w.code}>
                        {w.code} - {w.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="baladiya">
                    البلدية <span style={{ color: "red" }}>*</span>
                  </label>
                  <select
                    id="baladiya"
                    name="baladiya"
                    className="form-control"
                    value={formData.baladiya}
                    onChange={handleInputChange}
                    required
                    disabled={baladiyaList.length === 0}
                  >
                    <option value="">اختر بلديتك</option>
                    {baladiyaList.map((commune, idx) => (
                      <option key={idx} value={commune}>
                        {commune}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: "32px" }}>
                <label className="form-label">
                  الكمية أو العرض <span style={{ color: "red" }}>*</span>
                </label>
                <div className="quantity-selector">
                  {[
                    { val: "1", title: "1 عبوة", price: "1600 د.ج", badge: "" },
                    {
                      val: "2",
                      title: "2 عبوتين",
                      price: "2900 د.ج",
                      badge: "🎁 وفر 300 د.ج",
                    },
                    {
                      val: "3",
                      title: "3 عبوات",
                      price: "4300 د.ج",
                      badge: "🔥 توصيل مجاني",
                    },
                  ].map((opt) => (
                    <div
                      key={opt.val}
                      className={`quantity-card ${formData.quantity === opt.val ? "selected" : ""}`}
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, quantity: opt.val }))
                      }
                    >
                      <div className="q-info">
                        <span className="q-title">{opt.title}</span>
                        {opt.badge && (
                          <span className="q-badge">{opt.badge}</span>
                        )}
                      </div>
                      <span className="q-price">{opt.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: "24px" }}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary anim-pulse-green w-full form-submit-btn"
                >
                  <ShoppingCart size={20} />
                  {isSubmitting ? "جاري الإرسال..." : "تأكيد الطلب الآن"}
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "20px",
                  color: "var(--text-light)",
                  fontSize: "0.9rem",
                }}
              >
                <Shield size={16} /> معلوماتك محمية ولن يتم مشاركتها أبداً
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
