import {
  AlertCircle,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl } from "../config";
import { useI18n } from "../lib/i18n";
import type { Language } from "../types";
import { WhatsAppLogo } from "./BrandIcons";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const COPY: Record<
  Language,
  {
    triggerLabel: string;
    title: string;
    subtitle: string;
    greeting: string;
    placeholder: string;
    sendAria: string;
    closeAria: string;
    resetAria: string;
    thinking: string;
    whatsappCta: string;
    whatsappIntro: string;
    quickPrompts: string[];
    networkError: string;
  }
> = {
  en: {
    triggerLabel: "ODA Design Consultant",
    title: "ODA Design Consultant",
    subtitle: "Materials, timelines & bespoke guidance",
    greeting:
      "Welcome to Outstanding Design Art. Ask me about humidity-resistant materials for Muscat, estimated delivery timelines, or choosing the right closet, kitchen, or TV wall for your home.",
    placeholder: "Ask about materials, timeline, or room ideas...",
    sendAria: "Send message",
    closeAria: "Close design consultant",
    resetAria: "Reset conversation",
    thinking: "Preparing design recommendation...",
    whatsappCta: "Continue on WhatsApp",
    whatsappIntro:
      "Hello Outstanding Design Art, I spoke with the ODA Design Consultant and would like a free site visit in Muscat.",
    quickPrompts: [
      "Best materials for Oman's humidity?",
      "How long does a kitchen or closet take?",
      "Suggest a dressing room layout",
    ],
    networkError:
      "Connection interrupted. Please try again or reach us directly on WhatsApp.",
  },
  ar: {
    triggerLabel: "مستشار التصميم ODA",
    title: "مستشار التصميم ODA",
    subtitle: "الخامات، المدد الزمنية وتوجيهات التصميم",
    greeting:
      "أهلاً بك في فن التصميم المتميّز. اسألني عن أفضل الخامات المقاومة لرطوبة عُمان، أو المدة التقريبية للتنفيذ، أو اختيار أنسب تصميم للخزانة أو المطبخ أو جدار التلفزيون لمنزلك.",
    placeholder: "اكتب سؤالك عن الخامات أو المدة أو التصميم...",
    sendAria: "إرسال الرسالة",
    closeAria: "إغلاق مستشار التصميم",
    resetAria: "بدء محادثة جديدة",
    thinking: "جاري إعداد التوصية التصميمية...",
    whatsappCta: "المتابعة عبر واتساب",
    whatsappIntro:
      "مرحباً فن التصميم المتميّز، تحدثت مع مستشار التصميم ODA وأرغب في حجز زيارة معاينة مجانية في مسقط.",
    quickPrompts: [
      "ما أفضل خامة لرطوبة مسقط؟",
      "كم مدة تنفيذ المطبخ أو الخزانة؟",
      "اقترح تصميماً لغرفة الملابس",
    ],
    networkError:
      "تعذّر الاتصال مؤقتاً. يرجى المحاولة مجدداً أو التواصل معنا مباشرة عبر واتساب.",
  },
  fa: {
    triggerLabel: "مشاور طراحی ODA",
    title: "مشاور طراحی ODA",
    subtitle: "انتخاب متریال، زمان تحویل و راهنمای فضا",
    greeting:
      "به هنر طراحی متمایز خوش آمدید. می‌توانید درباره بهترین متریال برای رطوبت مسقط، زمان حدودی تحویل کار یا انتخاب مدل مناسب کمد، آشپزخانه و تی‌وی وال بپرسید.",
    placeholder: "سوال خود را درباره متریال، زمان یا مدل بپرسید...",
    sendAria: "ارسال پیام",
    closeAria: "بستن مشاور طراحی",
    resetAria: "شروع گفت‌وگوی جدید",
    thinking: "در حال آماده‌سازی پیشنهاد طراحی...",
    whatsappCta: "ادامه مشاوره در واتساپ",
    whatsappIntro:
      "سلام هنر طراحی متمایز، با مشاور طراحی ODA گفت‌وگو کردم و مایل به رزرو بازدید رایگان در مسقط هستم.",
    quickPrompts: [
      "چه متریالی برای رطوبت عمان بهتره؟",
      "زمان حدودی تحویل آشپزخانه و کمد چقدر است؟",
      "چه مدل کمد یا دریسینگ رومی مناسب من است؟",
    ],
    networkError:
      "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید یا مستقیم در واتساپ پیام دهید.",
  },
};

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function DesignConsultantWidget() {
  const { lang, isRTL } = useI18n();
  const c = COPY[lang];

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [isOpen, messages, loading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = { id: makeId(), role: "user", text: trimmed };
    const nextHistory = [...messages, userMsg].slice(-12);

    setMessages(nextHistory);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setError(data.error || c.networkError);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: "assistant", text: data.reply as string },
      ]);
    } catch {
      setError(c.networkError);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([]);
    setError(null);
    setInput("");
    inputRef.current?.focus();
  };

  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");
  const waSummary = lastUserMessage
    ? `${c.whatsappIntro}\n\n"${lastUserMessage.text.slice(0, 220)}"`
    : c.whatsappIntro;

  const anchorClass = isRTL ? "right-3 sm:right-6" : "left-3 sm:left-6";

  return (
    <div className={`fixed bottom-4 z-40 sm:bottom-5 ${anchorClass}`}>
      {isOpen && (
        <div
          role="dialog"
          aria-label={c.title}
          className="mb-3 flex h-[min(540px,76vh)] w-[min(370px,calc(100vw-2rem))] flex-col overflow-hidden border border-[#C8A24A]/40 bg-[#0B0D10]/95 shadow-[0_24px_64px_rgba(0,0,0,0.72)] backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#14171D] px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C8A24A]/50 bg-[#C8A24A]/15 text-[#E4C77C]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate font-editorial text-base font-medium text-[#F8F6F2]">
                  {c.title}
                </p>
                <p className="truncate text-[11px] text-[#E4C77C]/80">
                  {c.subtitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label={c.resetAria}
                  className="flex h-8 w-8 items-center justify-center text-[#F8F6F2]/60 transition-colors hover:text-[#E4C77C]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={c.closeAria}
                className="flex h-8 w-8 items-center justify-center text-[#F8F6F2]/70 transition-colors hover:text-[#E4C77C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {/* Initial Greeting */}
            <div className="max-w-[90%] border border-white/10 bg-[#14171D] px-3.5 py-2.5 text-xs leading-relaxed text-[#F8F6F2]/85 sm:text-[13px]">
              {c.greeting}
            </div>

            {/* Quick Prompt Chips (shown when chat is empty) */}
            {messages.length === 0 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {c.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="border border-[#C8A24A]/35 bg-[#C8A24A]/10 px-3 py-1.5 text-start text-xs text-[#E4C77C] transition-colors hover:border-[#E4C77C] hover:bg-[#C8A24A]/20"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Conversation History */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                    msg.role === "user"
                      ? "bg-[#C8A24A] font-medium text-[#0B0D10]"
                      : "border border-white/10 bg-[#14171D] text-[#F8F6F2]/90"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 border border-white/10 bg-[#14171D] px-3.5 py-2.5 text-xs text-[#E4C77C]">
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>{c.thinking}</span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 border border-[#E4C77C]/45 bg-[#2A1F10]/70 px-3 py-2.5 text-xs leading-relaxed text-[#F8F6F2]/90"
              >
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E4C77C]"
                  aria-hidden="true"
                />
                <span>{error}</span>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* WhatsApp Handoff Strip */}
          <div className="border-t border-white/10 bg-[#101319] px-4 py-2">
            <a
              href={buildWhatsAppUrl(waSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-xs font-medium text-[#25D366] transition-opacity hover:opacity-85"
            >
              <WhatsAppLogo className="h-3.5 w-3.5 shrink-0" />
              <span>{c.whatsappCta}</span>
            </a>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#14171D] p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1200}
              placeholder={c.placeholder}
              disabled={loading}
              className="h-10 min-w-0 flex-1 border border-white/15 bg-[#0B0D10] px-3 text-xs text-[#F8F6F2] placeholder:text-[#F8F6F2]/40 transition-colors focus:border-[#C8A24A] focus:outline-none disabled:opacity-60 sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={c.sendAria}
              className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#C8A24A] text-[#0B0D10] transition-colors hover:bg-[#E4C77C] disabled:opacity-40"
            >
              <Send
                className={`h-4 w-4 ${isRTL ? "-scale-x-100" : ""}`}
                aria-hidden="true"
              />
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={c.triggerLabel}
        className="lux-fab group flex h-10 items-center gap-2 rounded-full border border-[#C8A24A]/65 bg-[#0B0D10]/90 px-3.5 text-xs font-semibold text-[#E4C77C] shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-colors hover:border-[#E4C77C] hover:bg-[#14171D] sm:h-12 sm:gap-2.5 sm:px-4 sm:text-sm"
      >
        <Sparkles
          className="h-3.5 w-3.5 shrink-0 text-[#E4C77C] transition-transform duration-300 group-hover:scale-110 sm:h-4 sm:w-4"
          aria-hidden="true"
        />
        <span className="hidden sm:inline">{c.triggerLabel}</span>
        <span className="sm:hidden">ODA</span>
      </button>
    </div>
  );
}
