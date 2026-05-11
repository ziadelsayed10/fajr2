import { useState } from "react";
import { useTranslation } from "react-i18next";
import farmBg from "../assets/grass.webp";
import SuccessModal from "../components/SuccessModal";
import LanguageSwitcher from "../components/LanguageSwitcher";

const FORMSUBMIT_EMAIL = "Ofarag199888@gmail.com";

const PersonIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);
const DocIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
  </svg>
);
const LocationIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

export default function FactoryForm({ onBack }) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const [form, setForm] = useState({ factoryName: "", commercialReg: "", vatNumber: "", products: "", address: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.factoryName.trim()) e.factoryName = t("required");
    if (!form.commercialReg.trim()) e.commercialReg = t("required");
    if (!form.vatNumber.trim()) e.vatNumber = t("required");
    if (!form.products.trim()) e.products = t("required");
    if (!form.address.trim()) e.address = t("required");
    if (!form.phone.trim()) e.phone = t("required");
    else if (!/^[0-9+\s\-()]{7,20}$/.test(form.phone.trim())) e.phone = t("invalidPhone");
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ve = validate();
    if (Object.keys(ve).length > 0) { setErrors(ve); return; }
    setLoading(true);
    try {
      const data = new FormData();
      data.append("اسم المصنع", form.factoryName);
      data.append("رقم السجل التجاري", form.commercialReg);
      data.append("رقم ضريبة القيمة المضافة", form.vatNumber);
      data.append("المنتجات التي يتم تصنيعها", form.products);
      data.append("عنوان المصنع", form.address);
      data.append("رقم التواصل", form.phone);
      data.append("_subject", t("factorySubject"));
      data.append("_captcha", "false");
      await fetch(`https://formsubmit.co/${FORMSUBMIT_EMAIL}`, { method: "POST", body: data });
      setSuccess(true);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const inputCls = (field) =>
    `w-full border rounded-lg py-2.5 px-4 ${isAr ? "pr-10 text-right" : "pl-10 text-left"} text-sm outline-none transition-all bg-white ${
      errors[field] ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-green-500"
    }`;
  const iconCls = `absolute ${isAr ? "left-3" : "right-3"} top-1/2 -translate-y-1/2 text-gray-400`;

  return (
    <div
      className="min-h-screen flex items-center justify-start relative overflow-hidden"
      dir={isAr ? "rtl" : "ltr"}
      style={{ backgroundImage: `url(${farmBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <LanguageSwitcher variant="dark" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 bg-white/10 w-full max-w-md min-h-screen flex flex-col shadow-2xl px-8 py-8 sm:py-10 overflow-y-auto">
        <div className={`flex items-center justify-between mb-7 ${isAr ? "" : "flex-row-reverse"}`}>
          <button onClick={onBack}
            className="text-white/80 hover:text-white bg-white/15 hover:bg-white/25 rounded-lg p-2 transition-colors"
            aria-label="back">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d={isAr ? "M9 5l7 7-7 7" : "M9 5l7 7-7 7"} />
            </svg>
          </button>
          <h2 className="text-base font-bold text-white leading-snug text-center flex-1 px-3">
            {t("factoryFormTitle")}
          </h2>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 flex-1">

          {/* Factory Name */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">{t("factoryName")}</label>
            <div className="relative">
              <input type="text" name="factoryName" value={form.factoryName} onChange={handleChange}
                placeholder={t("factoryNamePH")} className={inputCls("factoryName")} />
              <span className={iconCls}><PersonIcon /></span>
            </div>
            {errors.factoryName && <p className="text-red-400 text-xs mt-1">{errors.factoryName}</p>}
          </div>

          {/* Commercial Reg */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">{t("commercialReg")}</label>
            <div className="relative">
              <input type="text" name="commercialReg" value={form.commercialReg} onChange={handleChange}
                placeholder={t("commercialRegPH")} className={inputCls("commercialReg")} />
              <span className={iconCls}><DocIcon /></span>
            </div>
            {errors.commercialReg && <p className="text-red-400 text-xs mt-1">{errors.commercialReg}</p>}
          </div>

          {/* VAT */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">{t("vatNumber")}</label>
            <div className="relative">
              <input type="text" name="vatNumber" value={form.vatNumber} onChange={handleChange}
                placeholder={t("vatNumberPH")} className={inputCls("vatNumber")} />
              <span className={iconCls}><DocIcon /></span>
            </div>
            {errors.vatNumber && <p className="text-red-400 text-xs mt-1">{errors.vatNumber}</p>}
          </div>

          {/* Products */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">{t("factoryProducts")}</label>
            <div className="relative">
              <input type="text" name="products" value={form.products} onChange={handleChange}
                placeholder={t("factoryProductsPH")} className={inputCls("products")} />
              <span className={iconCls}><DocIcon /></span>
            </div>
            {errors.products && <p className="text-red-400 text-xs mt-1">{errors.products}</p>}
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">{t("factoryAddress")}</label>
            <div className="relative">
              <input type="text" name="address" value={form.address} onChange={handleChange}
                placeholder={t("factoryAddressPH")} className={inputCls("address")} />
              <span className={iconCls}><LocationIcon /></span>
            </div>
            {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">{t("factoryPhone")}</label>
            <div className="relative">
              <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                placeholder={t("factoryPhonePH")} className={inputCls("phone")} />
              <span className={iconCls}><DocIcon /></span>
            </div>
            {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div className="pt-2">
            <button type="submit" disabled={loading}
              className="flex items-center gap-2 bg-[#0d3b2e] hover:bg-[#0a2e22] text-white px-7 py-2.5 rounded-lg font-semibold transition-all disabled:opacity-60">
              {loading ? t("sending") : t("submitBtn")}
              {!loading && (
                <svg className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-white/40 text-xs">WWW.FajrInternational.Com</div>
      </div>

      {success && <SuccessModal onClose={() => { setSuccess(false); onBack(); }} />}
    </div>
  );
}
