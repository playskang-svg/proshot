"use client";

import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  tier: "lite" | "pro";
  setTier: (tier: "lite" | "pro") => void;
}

declare global {
  interface Window {
    TossPayments?: (clientKey: string) => {
      requestPayment: (
        method: string,
        params: {
          amount: number;
          orderId: string;
          orderName: string;
          customerName?: string;
          successUrl: string;
          failUrl: string;
        }
      ) => void;
    };
    paypal?: {
      Buttons: (config: {
        createOrder: (data: unknown, actions: { order: { create: (param: unknown) => Promise<string> } }) => Promise<string>;
        onApprove: (data: { orderID: string }, actions: { order: { capture: () => Promise<unknown> } }) => Promise<void>;
        onError: (err: unknown) => void;
      }) => { render: (selector: string) => void };
    };
  }
}

export default function PaymentModal({
  isOpen,
  onClose,
  onSuccess,
  tier,
  setTier,
}: PaymentModalProps) {
  const { t, language } = useLanguage();
  const [payMethod, setPayMethod] = useState<"toss" | "paypal">("toss");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  if (!isOpen) return null;

  const priceKrw = tier === "lite" ? 990 : 2000;
  const priceUsd = tier === "lite" ? 0.75 : 1.50;

  const handleTossPayment = () => {
    setIsProcessing(true);
    // Simulate / test Toss Payments flow
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setPaymentSuccess(false);
      }, 1200);
    }, 1500);
  };

  const handleSimulatedPayPal = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setPaymentSuccess(false);
      }, 1200);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-5 sm:p-8 shadow-2xl border border-slate-100 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-slate-100">
          <div>
            <span className="text-[10px] sm:text-[11px] font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
              ProShot Pay
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1 keep-all">
              {t("paymentModalTitle")}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {paymentSuccess ? (
          <div className="py-8 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-3xl mb-4 animate-bounce">
              ✓
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">
              {language === "kr" ? "결제가 성공적으로 완료되었습니다!" : "Payment Successfully Approved!"}
            </h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              {t("paySuccessNotice")}
            </p>
          </div>
        ) : (
          <>
            {/* Download Plan Tier Selection */}
            <div className="mb-6">
              <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                {t("chooseOption")}
              </label>
              <div className="grid grid-cols-2 gap-3">
                {/* Lite Option */}
                <div
                  onClick={() => setTier("lite")}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    tier === "lite"
                      ? "border-indigo-600 bg-indigo-50/20 shadow-md ring-2 ring-indigo-500/10"
                      : "border-slate-100 bg-slate-50/40 hover:border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-indigo-700">Lite</span>
                    <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      ₩990 / $0.75
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{t("optionLiteTitle")}</p>
                  <p className="text-[10px] text-slate-400 font-medium mt-1 leading-tight">
                    {t("optionLiteDesc")}
                  </p>
                </div>

                {/* Pro Option */}
                <div
                  onClick={() => setTier("pro")}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    tier === "pro"
                      ? "border-indigo-600 bg-indigo-50/20 shadow-md ring-2 ring-indigo-500/10"
                      : "border-slate-100 bg-slate-50/40 hover:border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-violet-700">Studio Pro ✨</span>
                    <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                      ₩2,000 / $1.50
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{t("optionProTitle")}</p>
                  <p className="text-[10px] text-slate-400 font-medium mt-1 leading-tight">
                    {t("optionProDesc")}
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div className="mb-6">
              <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                {t("payMethodTitle")}
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100/80 rounded-2xl mb-4">
                <button
                  onClick={() => setPayMethod("toss")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                    payMethod === "toss"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {t("payMethodDomestic")}
                </button>
                <button
                  onClick={() => setPayMethod("paypal")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                    payMethod === "paypal"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {t("payMethodGlobal")}
                </button>
              </div>

              {/* Action Buttons */}
              {payMethod === "toss" ? (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={handleTossPayment}
                    disabled={isProcessing}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-300 text-white font-extrabold text-sm py-4 px-6 rounded-2xl transition-all shadow-lg shadow-indigo-600/15 flex items-center justify-center gap-2 active:scale-[0.98]"
                  >
                    {isProcessing ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                        {language === "kr" ? "결제 승인 진행 중..." : "Processing Payment..."}
                      </span>
                    ) : (
                      <>
                        <span>💳</span>
                        <span>
                          {language === "kr"
                            ? `토스 / 카카오 / 카드로 ${priceKrw.toLocaleString()}원 결제`
                            : `Pay ₩${priceKrw.toLocaleString()} via Card / KakaoPay`}
                        </span>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-slate-400 font-medium text-center">
                    * 테스트 결제 모드가 적용되어 있어 실제 신용카드 지출 없이 결제가 테스트 승인됩니다.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={handleSimulatedPayPal}
                    disabled={isProcessing}
                    className="w-full bg-[#FFC439] hover:bg-[#F2BA31] text-[#003087] font-extrabold text-sm py-4 px-6 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 active:scale-[0.98]"
                  >
                    {isProcessing ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-[#003087]/40 border-t-[#003087] animate-spin" />
                        Processing PayPal...
                      </span>
                    ) : (
                      <>
                        <span className="font-extrabold italic font-outfit text-base">PayPal</span>
                        <span>Pay ${priceUsd.toFixed(2)} USD</span>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-slate-400 font-medium text-center">
                    * PayPal Sandbox test mode enabled for checkout testing.
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
