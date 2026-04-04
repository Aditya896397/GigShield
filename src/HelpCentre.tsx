import React, { useLayoutEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ChevronLeft,
  Search,
  Rocket,
  Shield,
  MapPin,
  Wallet,
  FileWarning,
  User,
  Lock,
  Headphones,
  type LucideIcon,
} from "lucide-react";

interface HelpCentreProps {
  onBack: () => void;
}

type Article = { title: string; body: string };

type HelpModule = {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  articles: Article[];
};

const MODULES: HelpModule[] = [
  {
    id: "get-started",
    title: "Get started",
    description: "Sign up, verify your phone, and complete your first enrollment.",
    Icon: Rocket,
    articles: [
      {
        title: "How do I create a GigShield account?",
        body: "Tap Get Covered on the home page, enter your name and Indian mobile number (+91), choose your state and city, then complete the 5-step flow. You’ll verify with OTP where applicable and activate with UPI for your first premium.",
      },
      {
        title: "What do I need before I enroll?",
        body: "A valid 10-digit Indian mobile number, your primary delivery city, basic work details (platform, hours, vehicle), and a UPI ID to pay your weekly premium. No uploads are required for the demo experience.",
      },
      {
        title: "How long does enrollment take?",
        body: "Most riders finish in under 3 minutes. You can use demo shortcuts where shown to preview the dashboard faster.",
      },
    ],
  },
  {
    id: "coverage-triggers",
    title: "Coverage & triggers",
    description: "What we monitor, when payouts fire, and what each plan includes.",
    Icon: Shield,
    articles: [
      {
        title: "What is parametric insurance?",
        body: "Payouts are tied to objective signals—weather, AQI, bandhs, etc.—not to you filing a claim. When a trigger matches your zone and plan, our engine calculates a payout automatically.",
      },
      {
        title: "What’s the difference between Basic, Standard, and Pro?",
        body: "Basic covers weather-only triggers. Standard adds AQI and bandh-type events. Pro includes all published triggers for your zone. See Pricing on the home page for weekly fees and daily caps.",
      },
      {
        title: "How do you know I was supposed to work?",
        body: "The product is designed to pair with zone presence and platform activity signals. This demo illustrates the experience; production would use consented data and fraud checks as described in our policies.",
      },
    ],
  },
  {
    id: "zones-shifts",
    title: "Zones & shifts",
    description: "Delivery areas, shift patterns, and how zones relate to payouts.",
    Icon: MapPin,
    articles: [
      {
        title: "Why do you ask for my city and zones?",
        body: "Triggers are evaluated per geography. Your selected zones help match weather, AQI, and civic alerts to where you actually deliver.",
      },
      {
        title: "Can I change my zones later?",
        body: "In a full product, you’d update zones from your profile or support. Here, zones are captured during onboarding to showcase the flow.",
      },
      {
        title: "What if I work across multiple areas?",
        body: "You can select multiple zones when offered. Payout logic uses the overlap between verified activity and triggered regions—details would be spelled out in your policy schedule.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments & billing",
    description: "Premiums, UPI, renewals, and receipts.",
    Icon: Wallet,
    articles: [
      {
        title: "How do I pay my premium?",
        body: "During activation you enter a valid UPI VPA (e.g. name@upi). This demo does not charge real money; it simulates a successful mandate for onboarding.",
      },
      {
        title: "When am I charged?",
        body: "Plans are quoted per week. A production rollout would debit according to your billing settings and send SMS/email confirmations.",
      },
      {
        title: "Where can I see my payment history?",
        body: "Use the Dashboard (after login) to explore plan and payout summaries in this demo. Export and tax documents would be added in a live product.",
      },
    ],
  },
  {
    id: "claims-payouts",
    title: "Claims & payouts",
    description: "Automatic payouts, timing, and disputes.",
    Icon: FileWarning,
    articles: [
      {
        title: "Do I need to file a claim?",
        body: "No manual claim is required for parametric triggers. When conditions are met and validated, a payout is initiated automatically.",
      },
      {
        title: "How fast is payout?",
        body: "GigShield is built for fast UPI settlement—often within hours. Exact timelines depend on bank holidays, validation queues, and your verified account status.",
      },
      {
        title: "Something looks wrong—what should I do?",
        body: "Use Contact in the footer to reach support with your registered mobile number and shift date. This demo includes sample dashboard data only.",
      },
    ],
  },
  {
    id: "account",
    title: "Account & login",
    description: "OTP, sessions, profile, and security basics.",
    Icon: User,
    articles: [
      {
        title: "I didn’t receive an OTP",
        body: "In demo mode you can use the “Fill demo OTP” shortcut on the login screen. Live SMS depends on carrier delivery—wait 60s, check signal, then request a resend.",
      },
      {
        title: "How do I log out?",
        body: "From the Dashboard, use the logout control to return to the home page. Sessions are browser-based in this demo.",
      },
      {
        title: "Can I use GigShield on two phones?",
        body: "Production accounts typically bind to one verified identity. For security, avoid sharing OTPs and contact support if your device changes.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy & data",
    description: "What we collect, why we collect it, and your choices.",
    Icon: Lock,
    articles: [
      {
        title: "What data does GigShield use?",
        body: "Minimum data to underwrite and pay: identity, contact, work geography, and signals needed to validate triggers and prevent fraud. See the Privacy Policy link in the footer for the full picture.",
      },
      {
        title: "Can I delete my data?",
        body: "You may request deletion or export where applicable by law. Support can guide you through identity verification steps.",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact & support",
    description: "Reach the team and escalation paths.",
    Icon: Headphones,
    articles: [
      {
        title: "How do I talk to a human?",
        body: "Tap Contact in the footer (or Contact Us in the top nav) to open WhatsApp with a pre-filled message—the same click-to-chat flow used on sites like AgroScope. Add your registered phone number in the chat if you can.",
      },
      {
        title: "Where do I report a bug in the app?",
        body: "Send steps to reproduce, your browser/OS version, and screenshots to the same support channel. It helps us prioritize fixes.",
      },
    ],
  },
];

function normalize(s: string) {
  return s.toLowerCase().trim();
}

export default function HelpCentre({ onBack }: HelpCentreProps) {
  const [query, setQuery] = useState("");

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(query);
    if (!q) return MODULES;

    return MODULES.map((mod) => {
      const modMatch =
        normalize(mod.title).includes(q) ||
        normalize(mod.description).includes(q) ||
        normalize(mod.id).includes(q);
      const articles = mod.articles.filter(
        (a) => normalize(a.title).includes(q) || normalize(a.body).includes(q)
      );
      if (modMatch) return { ...mod, articles: mod.articles };
      if (articles.length) return { ...mod, articles };
      return null;
    }).filter(Boolean) as HelpModule[];
  }, [query]);

  return (
    <div
      className="min-h-screen bg-[#f1f3f4] text-[#202124]"
      style={{ fontFamily: "'Barlow', system-ui, sans-serif" }}
    >
      {/* Top bar — Google Help–style utility strip */}
      <header className="sticky top-0 z-40 border-b border-[#dadce0] bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[#dadce0] bg-white px-3 py-2 text-sm font-medium text-[#1a73e8] hover:bg-[#f8f9fa]"
          >
            <ChevronLeft size={18} className="text-[#1a73e8]" />
            Back
          </button>
          <div className="min-w-0 flex-1">
            <p
              className="truncate text-xs font-semibold uppercase tracking-wider text-[#E8180A]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              GigShield Help Centre
            </p>
            <p className="truncate text-sm text-[#5f6368]">Find answers about coverage, payouts, and your account</p>
          </div>
        </div>
        {/* Search — prominent like Google Help */}
        <div className="border-t border-[#f1f3f4] bg-[#f8f9fa] px-4 py-4 sm:px-6">
          <div className="relative mx-auto max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#5f6368]" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe your issue or search topics (e.g. payout, UPI, OTP)"
              className="w-full rounded-full border border-[#dadce0] bg-white py-3.5 pl-12 pr-4 text-[15px] text-[#202124] shadow-sm outline-none ring-0 placeholder:text-[#80868b] focus:border-[#1a73e8] focus:shadow-[0_1px_6px_rgba(26,115,232,0.28)]"
              aria-label="Search help articles"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <h1
            className="mb-2 text-[28px] font-bold tracking-tight text-[#202124] sm:text-[32px]"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Browse help topics
          </h1>
          <p className="mb-8 max-w-2xl text-[15px] leading-relaxed text-[#5f6368]">
            Choose a module to expand articles—same idea as Google&apos;s Help Centers: organized categories, short answers, and
            consistent navigation.
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#dadce0] bg-white p-10 text-center shadow-sm">
              <p className="text-[15px] font-medium text-[#202124]">No articles match &quot;{query}&quot;</p>
              <p className="mt-2 text-sm text-[#5f6368]">Try different keywords or clear the search box to see all topics.</p>
              <button
                type="button"
                className="mt-4 rounded-full border border-[#dadce0] bg-white px-4 py-2 text-sm font-medium text-[#1a73e8] hover:bg-[#f8f9fa]"
                onClick={() => setQuery("")}
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {filtered.map((mod, i) => {
                const ModIcon = mod.Icon;
                return (
                <motion.section
                  key={mod.id}
                  id={mod.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="overflow-hidden rounded-2xl border border-[#dadce0] bg-white shadow-sm"
                >
                  <div className="flex gap-4 border-b border-[#f1f3f4] bg-white p-5 sm:p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8180A]/10">
                      <ModIcon size={24} className="text-[#E8180A]" strokeWidth={2} aria-hidden />
                    </span>
                    <div>
                      <h2
                        className="text-lg font-bold leading-snug text-[#202124] sm:text-xl"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        {mod.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-[#5f6368]">{mod.description}</p>
                    </div>
                  </div>
                  <ul className="divide-y divide-[#f1f3f4]">
                    {mod.articles.map((article, j) => (
                      <li key={`${mod.id}-${j}`}>
                        <details className="group open:bg-[#f8f9fa]">
                          <summary className="cursor-pointer list-none px-5 py-4 pr-10 text-[15px] font-medium text-[#1a73e8] marker:content-none hover:underline sm:px-6 [&::-webkit-details-marker]:hidden">
                            <span className="flex items-start justify-between gap-3">
                              <span>{article.title}</span>
                              <span className="mt-0.5 shrink-0 text-[#5f6368] transition-transform group-open:rotate-180">▼</span>
                            </span>
                          </summary>
                          <div className="border-t border-[#f1f3f4] bg-white px-5 pb-5 pt-0 text-[14px] leading-relaxed text-[#3c4043] sm:px-6">
                            <p className="pt-4">{article.body}</p>
                          </div>
                        </details>
                      </li>
                    ))}
                  </ul>
                </motion.section>
                );
              })}
            </div>
          )}
        </motion.div>

        <footer className="mt-12 border-t border-[#dadce0] pt-8 text-center text-sm text-[#5f6368]">
          <p>Can&apos;t find what you need? Use <strong className="text-[#202124]">Contact</strong> in the site footer (demo).</p>
        </footer>
      </main>
    </div>
  );
}
