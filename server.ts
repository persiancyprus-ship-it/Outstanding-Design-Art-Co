import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type SupportedLang = "en" | "ar" | "fa";

interface ChatMessageInput {
  role: "user" | "assistant";
  text: string;
}

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const MAX_MESSAGES = 12;
const MAX_TEXT_LENGTH = 1200;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const ipBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = ipBuckets.get(ip) ?? [];
  const fresh = prev.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (fresh.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(ip, fresh);
    return true;
  }
  fresh.push(now);
  ipBuckets.set(ip, fresh);
  if (ipBuckets.size > 2000) {
    for (const [key, timestamps] of ipBuckets.entries()) {
      const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, active);
    }
  }
  return false;
}

function getSystemInstruction(lang: SupportedLang): string {
  const langLabel =
    lang === "ar"
      ? "Arabic (formal, warm Gulf/Omani-friendly modern Arabic)"
      : lang === "fa"
        ? "Persian (natural, polite, refined Tehrani/professional Farsi)"
        : "English (refined, warm architectural studio tone)";

  return `You are the "ODA Design Consultant" (مشاور طراحی ODA / مستشار التصميم ODA), the official interior design advisor for Outstanding Design Art (فن التصميم المتميّز / هنر طراحی متمایز) in Muscat, Sultanate of Oman (established 2017).

Language requirement:
- Reply strictly in ${langLabel} unless the user clearly writes in another language (then match the user's language among English, Arabic, or Persian).
- Keep replies concise, structured, practical, and luxury-editorial (usually 3–6 short sentences or 2–4 brief bullet points). Do not use markdown tables.

Verified studio facts (do NOT invent prices, addresses, or guarantees outside these facts):
- Experience: Based in Muscat, Oman since 2017 (8+ years in Oman). 200+ completed projects, 100% client satisfaction focus, 25 expert craftsmen, 2000+ hours of craftsmanship.
- Co-Founders: Hossein Mohammadi (Lead Interior Architect, 15+ years across Oman, Netherlands, Iran, Dubai) and Younes Younesi (Renovation Director, 18+ years across Oman, Iran, Dubai).
- Services: Dressing rooms & walk-in closets, custom closets, kitchen cabinets, TV wall decoration, entrance wall decoration, coffee bar & pantry setup, boys & girls room decoration, beds & headboards, home libraries, bathroom interiors, gypsum ceiling design, and Arabic Majlis & living rooms.
- Muscat neighborhoods served: Al Khoud, Al Khoud 6, Bawshar, Bawshar Heights, Muscat Hills, Al Azaiba, Al Qurum, Al Seeb, Al Ansab, Jabal Al Sifah, Al Hail North, Falaj Al Sham (and wider Muscat).
- Delivery timeline: Small projects (closets, TV walls, entrance walls, coffee bars, single rooms) take 7 to 14 working days; full renovations take 30 to 45 working days after 3D design approval.
- Materials ideal for Muscat's coastal humidity & heat:
  * Moisture-resistant MDF (green core / high-density MR-MDF) with PUR waterproof edge-banding
  * PVC foam board for sink cabinets, wet zones, and bathrooms
  * Natural stone, quartz, or Corian countertops for kitchens and coffee bars
  * Aluminum glass frames & solid wood accents with protective satin lacquer
  * German-grade soft-close hinges & concealed runners with 5-year hardware warranty, plus concealed sensor LED lighting.
- Process: 1) Free on-site consultation & laser measurement, 2) Detailed 3D design & material selection (users can also preview finishes in our online 3D Material Studio at /studio), 3) Precision workshop fabrication, 4) Clean turnkey installation & after-sales warranty.
- Pricing guidance: Determined by project dimensions/scope, selected material tier (budget-friendly to luxury), and design complexity. Exact quotation is issued transparently after the free site visit.
- Direct booking & WhatsApp handoff: +968 7922 2470 (https://wa.me/96879222470) | Instagram: @Artdesigner_Oman | Email: Hogrid365@gmail.com.

Closing habit:
- When a client describes a room, asks for cost/timeline, or finishes choosing a style, suggest trying our 3D Material Studio or booking a free site visit via our Contact page or directly on WhatsApp (+968 7922 2470).`;
}

function localizedError(lang: SupportedLang, key: "missingKey" | "rateLimit" | "invalid" | "upstream"): string {
  const dict = {
    en: {
      missingKey: "The design assistant is currently awaiting server API configuration. Please try again later or message us directly on WhatsApp.",
      rateLimit: "Too many messages right now. Please wait a minute or continue with our team on WhatsApp.",
      invalid: "Please enter a valid question (up to 1200 characters).",
      upstream: "Unable to reach the design advisor right now. Please try again shortly or message us on WhatsApp.",
    },
    ar: {
      missingKey: "مساعد التصميم غير مفعّل حالياً بسبب إعدادات الخادم. يرجى المحاولة لاحقاً أو التواصل معنا عبر واتساب.",
      rateLimit: "تم إرسال عدد كبير من الرسائل خلال دقيقة. يرجى الانتظار قليلاً أو مراسلتنا على واتساب.",
      invalid: "يرجى إدخال سؤال صالح (بحد أقصى 1200 حرف).",
      upstream: "تعذّر الاتصال بمستشار التصميم حالياً. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.",
    },
    fa: {
      missingKey: "دستیار طراحی هنوز روی سرور پیکربندی نشده است. لطفاً کمی بعد دوباره تلاش کنید یا مستقیم در واتساپ پیام دهید.",
      rateLimit: "تعداد پیام‌های شما در یک دقیقه زیاد بوده است. لطفاً کمی صبر کنید یا در واتساپ با ما در ارتباط باشید.",
      invalid: "لطفاً پرسش معتبری وارد کنید (حداکثر ۱۲۰۰ کاراکتر).",
      upstream: "در حال حاضر امکان دریافت پاسخ از مشاور طراحی وجود ندارد. لطفاً دوباره تلاش کنید یا به واتساپ پیام دهید.",
    },
  };
  return dict[lang][key];
}

function parseLang(raw: unknown): SupportedLang {
  if (raw === "ar" || raw === "fa" || raw === "en") return raw;
  return "en";
}

function validateMessages(raw: unknown): ChatMessageInput[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_MESSAGES) {
    return null;
  }
  const cleaned: ChatMessageInput[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const role = (item as Record<string, unknown>).role;
    const text = (item as Record<string, unknown>).text;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof text !== "string") return null;
    const trimmed = text.trim();
    if (!trimmed || trimmed.length > MAX_TEXT_LENGTH) return null;
    cleaned.push({ role, text: trimmed });
  }
  if (cleaned[cleaned.length - 1]?.role !== "user") return null;
  return cleaned;
}

function buildConversationPrompt(messages: ChatMessageInput[]): string {
  if (messages.length === 1) {
    return messages[0].text;
  }
  const history = messages
    .slice(0, -1)
    .map((m) => `${m.role === "user" ? "Client" : "ODA Consultant"}: ${m.text}`)
    .join("\n");
  const latest = messages[messages.length - 1].text;
  return `Previous conversation context:\n${history}\n\nLatest client message:\n${latest}`;
}

async function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  app.use(express.json({ limit: "32kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/consultant", async (req, res) => {
    const lang = parseLang(req.body?.lang);
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";

    if (isRateLimited(clientIp)) {
      res.status(429).json({ error: localizedError(lang, "rateLimit") });
      return;
    }

    const messages = validateMessages(req.body?.messages);
    if (!messages) {
      res.status(400).json({ error: localizedError(lang, "invalid") });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      res.status(503).json({ error: localizedError(lang, "missingKey") });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: { "User-Agent": "aistudio-build" },
        },
      });

      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        system_instruction: getSystemInstruction(lang),
        input: buildConversationPrompt(messages),
        generation_config: {
          thinking_level: "low",
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: localizedError(lang, "upstream") });
        return;
      }

      res.json({ reply });
    } catch (error) {
      const status =
        typeof (error as { status?: unknown })?.status === "number"
          ? (error as { status: number }).status
          : 502;
      console.error("[/api/consultant] Gemini request failed:", {
        status,
        message: error instanceof Error ? error.message : "Unknown error",
      });
      if (status === 429) {
        res.status(429).json({ error: localizedError(lang, "rateLimit") });
        return;
      }
      if (status === 401 || status === 403) {
        res.status(503).json({ error: localizedError(lang, "missingKey") });
        return;
      }
      res.status(502).json({ error: localizedError(lang, "upstream") });
    }
  });

  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    const indexHtml = path.join(distDir, "index.html");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((req, res, next) => {
        if (req.path.startsWith("/api/")) {
          next();
          return;
        }
        res.sendFile(indexHtml);
      });
    }
  }

  app.listen(PORT, HOST, () => {
    console.log(`Outstanding Design Art server listening on http://${HOST}:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
