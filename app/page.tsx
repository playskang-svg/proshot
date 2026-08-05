"use client";

import { useState } from "react";
import Image from "next/image";
import UploadCard from "./components/UploadCard";
import PaymentModal from "./components/PaymentModal";
import { CATEGORIES, STYLES } from "./lib/styles";
import { useAuth } from "./context/AuthContext";
import { useLanguage } from "./context/LanguageContext";

export default function Home() {
  const { user, signInWithGoogle, logout } = useAuth();
  const { t, language, toggleLanguage } = useLanguage();

  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [payTier, setPayTier] = useState<"lite" | "pro">("lite");

  const scrollToUpload = () => {
    const element = document.getElementById("upload-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openPaymentModal = (tier: "lite" | "pro") => {
    setPayTier(tier);
    setIsPaymentOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-slate-50/40 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
      
      {/* Subtle Background Glows */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-200/20 to-purple-200/20 blur-3xl opacity-75" />
        <div className="absolute top-[20%] right-[5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-rose-100/30 to-amber-100/20 blur-3xl opacity-60" />
        <div className="absolute bottom-[10%] left-[20%] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-sky-100/30 to-indigo-100/20 blur-3xl opacity-50" />
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-100/80 bg-white/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-indigo-950 font-outfit">
              ProShot
            </span>
            <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">{t("navHowItWorks")}</a>
            <a href="#showcase" className="hover:text-indigo-600 transition-colors">{t("navGallery")}</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors font-bold text-indigo-600">{t("navPricing")} 💳</a>
          </nav>
          <div className="flex items-center gap-3">
            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-extrabold px-3 py-1.5 rounded-full transition-all active:scale-95 border border-slate-200/60"
              title="Switch Language / 언어 변경"
            >
              <span>🌐</span>
              <span>{t("langToggle")}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-slate-100/80 px-3 py-1.5 rounded-full">
                  {user.user_metadata?.avatar_url ? (
                    <img src={user.user_metadata.avatar_url} alt={user.user_metadata?.full_name || "User"} className="w-6 h-6 rounded-full" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                      {(user.user_metadata?.full_name?.[0] || user.email?.[0] || "U").toUpperCase()}
                    </div>
                  )}
                  <span className="text-xs font-bold text-slate-700 hidden sm:inline">{user.user_metadata?.full_name || user.email}</span>
                </div>
                <button
                  onClick={logout}
                  className="text-xs text-slate-500 hover:text-slate-800 font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  {t("logout")}
                </button>
              </div>
            ) : (
              <button
                onClick={signInWithGoogle}
                className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm active:scale-[0.98]"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                {t("loginGoogle")}
              </button>
            )}
            <button
              onClick={scrollToUpload}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-200 shadow-md shadow-slate-950/5 active:scale-[0.98]"
            >
              {t("start")}
            </button>
          </div>
        </div>
      </header>


      {/* Hero Section */}
      <section className="relative pt-20 pb-12 md:pt-32 md:pb-20 px-6 max-w-7xl mx-auto text-center">
        {/* Eyebrow Tag */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100/80 mb-8 animate-fade-in shadow-sm">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          {t("eyebrow")}
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] mb-6 max-w-4xl mx-auto text-balance">
          {t("heroTitleLine1")}<br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
            {t("heroTitleLine2")}
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium mb-8 leading-relaxed text-balance">
          {t("heroSub")}
        </p>

        {/* Category chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const label =
              cat.id === "business" ? t("catBusiness") :
              cat.id === "id" ? t("catConcept") :
              cat.id === "fun" ? t("catFun") : t("catCustom");

            return (
              <span
                key={cat.id}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/80 text-slate-600 border border-slate-200/80 shadow-sm"
              >
                {cat.emoji} {label}
              </span>
            );
          })}
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-600 text-white shadow-sm">
            {t("printSheetChip")}
          </span>
        </div>

        {/* Primary CTA button */}
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={scrollToUpload}
            className="group relative inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg px-8 py-4.5 rounded-2xl transition-all duration-300 shadow-xl shadow-slate-950/10 hover:shadow-2xl hover:shadow-indigo-500/20 active:scale-[0.98] overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              {t("ctaHero")}
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <span className="text-xs text-slate-400 font-semibold tracking-wide">
            {t("heroSubTag")}
          </span>
        </div>
      </section>

      {/* Before-After Showcase Section */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="relative bg-white/60 backdrop-blur-md rounded-3xl border border-slate-100/80 p-6 sm:p-10 md:p-12 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Before Card */}
          <div className="w-full md:w-5/12 flex flex-col items-center">
            <div className="relative w-60 h-60 sm:w-68 sm:h-68 rounded-2xl overflow-hidden shadow-md border-4 border-white transform -rotate-2 hover:rotate-0 transition-transform duration-300">
              <Image
                src="/images/selfie_before.png"
                alt="원본 셀카 사진"
                fill
                sizes="(max-width: 768px) 240px, 272px"
                className="object-cover"
                priority
              />
              <div className="absolute bottom-3 left-3 bg-rose-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                {t("beforeLabel")}
              </div>
            </div>
          </div>

          {/* Connection Indicator */}
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 shadow-md text-indigo-600 animate-bounce">
              <svg className="w-6 h-6 rotate-90 md:rotate-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </div>
            <span className="text-[10px] font-extrabold text-indigo-600 tracking-wider uppercase bg-indigo-50 px-2.5 py-0.5 rounded-full">
              ProShot AI
            </span>
          </div>

          {/* After Card */}
          <div className="w-full md:w-5/12 flex flex-col items-center">
            <div className="relative w-60 h-60 sm:w-68 sm:h-68 rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-300 ring-4 ring-indigo-500/5">
              <Image
                src="/images/profile_after.png"
                alt="AI 생성 프로필 헤드샷"
                fill
                sizes="(max-width: 768px) 240px, 272px"
                className="object-cover"
                priority
              />
              <div className="absolute bottom-3 left-3 bg-indigo-600/95 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                {t("afterLabel")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upload & Style Selection Section */}
      <section id="upload-section" className="max-w-5xl mx-auto px-6 pb-24 scroll-mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
            {t("uploadTitle")}
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto">
            {t("uploadSub")}
          </p>
        </div>
        <UploadCard />
      </section>

      {/* Pricing & Checkout Section */}
      <section id="pricing" className="py-20 px-6 bg-slate-100/40 border-y border-slate-100 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-indigo-50 text-indigo-600 border border-indigo-100 mb-3 shadow-sm">
              💳 PRICING & PAYMENT
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-4 sm:text-4xl">
              {t("pricingTitle")}
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto font-medium">
              {t("pricingSub")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Flash Lite Plan */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-extrabold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full">
                    Flash Lite
                  </span>
                  <span className="text-xs font-bold text-slate-400">Digital Use</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{t("pricingLiteTitle")}</h3>
                <p className="text-xs text-slate-500 mb-6">{t("pricingLiteDesc")}</p>
                <div className="mb-6 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900">{t("pricingLitePrice")}</span>
                  <span className="text-sm font-bold text-slate-400">({t("pricingLiteUsd")})</span>
                </div>
                <ul className="space-y-3 text-xs font-bold text-slate-600 mb-8 border-t border-slate-100 pt-6">
                  <li className="flex items-center gap-2">{t("pricingLiteFeat1")}</li>
                  <li className="flex items-center gap-2">{t("pricingLiteFeat2")}</li>
                  <li className="flex items-center gap-2">{t("pricingLiteFeat3")}</li>
                </ul>
              </div>
              <button
                onClick={() => openPaymentModal("lite")}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm py-4 px-6 rounded-2xl transition-all shadow-md active:scale-[0.98]"
              >
                💳 {t("buyNowBtn")} (990원)
              </button>
            </div>

            {/* Studio Pro Plan */}
            <div className="bg-gradient-to-b from-indigo-50/50 via-white to-white rounded-3xl border-2 border-indigo-600 p-8 shadow-xl relative flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[11px] font-extrabold px-4 py-1 rounded-full uppercase tracking-wider shadow">
                MOST POPULAR ★
              </div>
              <div>
                <div className="flex justify-between items-center mb-4 mt-1">
                  <span className="text-xs font-extrabold text-violet-700 bg-violet-50 px-3 py-1 rounded-full">
                    Studio Pro ✨
                  </span>
                  <span className="text-xs font-bold text-indigo-600">2K High-Res Print</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{t("pricingProTitle")}</h3>
                <p className="text-xs text-slate-500 mb-6">{t("pricingProDesc")}</p>
                <div className="mb-6 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-indigo-600">{t("pricingProPrice")}</span>
                  <span className="text-sm font-bold text-slate-400">({t("pricingProUsd")})</span>
                </div>
                <ul className="space-y-3 text-xs font-bold text-slate-600 mb-8 border-t border-slate-100 pt-6">
                  <li className="flex items-center gap-2">{t("pricingProFeat1")}</li>
                  <li className="flex items-center gap-2">{t("pricingProFeat2")}</li>
                  <li className="flex items-center gap-2">{t("pricingProFeat3")}</li>
                </ul>
              </div>
              <button
                onClick={() => openPaymentModal("pro")}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm py-4 px-6 rounded-2xl transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
              >
                💳 {t("buyNowBtn")} (2,000원)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-4 sm:text-4xl">
              {t("howItWorksTitle")}
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium">
              {t("howItWorksSub")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl border border-slate-100/80 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-xl mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t("howItWorksStep1Title")}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {t("howItWorksStep1Sub")}
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl border border-slate-100/80 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-xl mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t("howItWorksStep2Title")}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {t("howItWorksStep2Sub")}
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl border border-slate-100/80 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-xl mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t("howItWorksStep3Title")}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {t("howItWorksStep3Sub")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Style Gallery / Showcase Section */}
      <section id="showcase" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-4 sm:text-4xl">
            {t("showcaseTitle")}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">
            {t("showcaseSub")}
          </p>
        </div>

        {/* Full style lineup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto mb-16">
          {STYLES.map((style) => (
            <div
              key={style.id}
              className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md hover:border-indigo-100 hover:-translate-y-0.5 transition-all flex flex-col items-center text-center"
            >
              <span className="text-3xl mb-2">{style.emoji}</span>
              <span className="text-sm font-bold text-slate-800 leading-tight">
                {language === "en" ? style.labelEn : style.label}
              </span>
              <span className="text-[11px] text-slate-400 font-medium mt-1 leading-tight">
                {language === "en" ? style.descriptionEn : style.description}
              </span>
            </div>
          ))}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl p-4 shadow-md flex flex-col items-center justify-center text-center text-white">
            <span className="text-3xl mb-2">✍️</span>
            <span className="text-sm font-bold leading-tight">{t("customTitle")}</span>
            <span className="text-[11px] text-indigo-100 font-medium mt-1 leading-tight">
              {t("customDesc")}
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Woman Showcase Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center">
            <div className="relative w-full aspect-square max-w-[280px] rounded-2xl overflow-hidden mb-6 shadow-inner">
              <Image
                src="/images/profile_woman.png"
                alt="여성 비즈니스 프로필 사진 스타일"
                fill
                sizes="(max-width: 768px) 280px, 280px"
                className="object-cover"
              />
            </div>
            <div className="text-center">
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                {t("womanShowcaseTag")}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-4">{t("womanShowcaseTitle")}</h3>
              <p className="text-slate-500 text-xs mt-1 px-4">
                {t("womanShowcaseSub")}
              </p>
            </div>
          </div>

          {/* Man Showcase Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center">
            <div className="relative w-full aspect-square max-w-[280px] rounded-2xl overflow-hidden mb-6 shadow-inner">
              <Image
                src="/images/profile_after.png"
                alt="남성 비즈니스 프로필 사진 스타일"
                fill
                sizes="(max-width: 768px) 280px, 280px"
                className="object-cover"
              />
            </div>
            <div className="text-center">
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
                {t("manShowcaseTag")}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-4">{t("manShowcaseTitle")}</h3>
              <p className="text-slate-500 text-xs mt-1 px-4">
                {t("manShowcaseSub")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <div className="relative bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 md:p-16 text-center shadow-2xl overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500 rounded-full blur-[80px] opacity-35" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500 rounded-full blur-[80px] opacity-35" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 text-balance">
              {t("bottomCtaTitle")}
            </h2>
            <p className="text-indigo-200 text-sm md:text-base mb-8 leading-relaxed max-w-lg mx-auto text-balance">
              {t("bottomCtaSub")}
            </p>
            <button
              onClick={scrollToUpload}
              className="group relative inline-flex items-center justify-center bg-white hover:bg-slate-50 text-slate-900 font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-200 active:scale-[0.98] shadow-lg shadow-white/5 hover:shadow-xl hover:shadow-white/10"
            >
              {t("ctaHero")}
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 font-outfit">ProShot</span>
            <span>— AI CITY BUILDERS</span>
          </div>
          <div>
            <p>{t("footerCopy")}</p>
          </div>
        </div>
      </footer>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={() => alert(language === "kr" ? "결제가 완료되었습니다! 원하시는 스타일로 AI 사진을 생성해 보세요." : "Payment completed! Upload your photo and generate headshots.")}
        tier={payTier}
        setTier={setPayTier}
      />

    </div>
  );
}
