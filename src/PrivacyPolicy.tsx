import React, { useLayoutEffect } from "react";
import { ChevronLeft } from "lucide-react";

interface PrivacyPolicyProps {
  onBack: () => void;
}

const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-24">
    <h2
      className="mb-4 text-[22px] font-semibold tracking-tight text-[#202124]"
      style={{ fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}
    >
      {title}
    </h2>
    <div className="space-y-3 text-[15px] leading-[1.7] text-[#3c4043]" style={{ fontFamily: "'Barlow', system-ui, sans-serif" }}>
      {children}
    </div>
  </section>
);

export default function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#202124]" style={{ fontFamily: "'Barlow', system-ui, sans-serif" }}>
      <header className="sticky top-0 z-10 border-b border-[#dadce0] bg-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 rounded-full border border-[#dadce0] px-3 py-2 text-sm font-medium text-[#1a73e8] hover:bg-[#f8f9fa]"
          >
            <ChevronLeft size={18} aria-hidden />
            Back
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-medium uppercase tracking-wider text-[#5f6368]">GigShield</p>
        <h1
          className="mt-2 text-[clamp(28px,5vw,40px)] font-normal leading-tight text-[#202124]"
          style={{ fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}
        >
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#5f6368]">Last updated: April 4, 2026</p>
        <p className="mt-8 text-[15px] leading-[1.7] text-[#3c4043]">
          This policy describes how GigShield Technologies Pvt. Ltd. (&quot;GigShield,&quot; &quot;we,&quot; &quot;us&quot;) handles
          information when you use our websites, apps, and related services (collectively, the &quot;Services&quot;).
        </p>

        <nav
          aria-label="On this page"
          className="my-10 rounded-lg border border-[#dadce0] bg-[#f8f9fa] p-5 text-[14px] text-[#1a73e8]"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#5f6368]">On this page</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {[
              ["intro", "Introduction"],
              ["collect", "Information we collect"],
              ["use", "How we use information"],
              ["share", "When information is shared"],
              ["security", "Security"],
              ["rights", "Your choices & rights"],
              ["children", "Children"],
              ["changes", "Changes to this policy"],
              ["contact", "Contact us"],
            ].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-14">
          <Section id="intro" title="Introduction">
            <p>
              We build parametric income protection for India&apos;s delivery workforce. To provide enrollment, payouts, fraud
              prevention, and support, we need certain information. We limit collection to what is relevant for these purposes and
              describe our practices below.
            </p>
          </Section>

          <Section id="collect" title="Information we collect">
            <p className="font-medium text-[#202124]">You provide</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Identity and contact details (e.g. name, mobile number, city or delivery zones).</li>
              <li>Work-related preferences you enter during onboarding (e.g. platform, hours, vehicle type).</li>
              <li>Payment identifiers needed to bill premiums or send payouts (e.g. UPI VPA where applicable).</li>
              <li>Communications you send us (e.g. support messages, feedback).</li>
            </ul>
            <p className="mt-4 font-medium text-[#202124]">We collect automatically</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Device and log data (e.g. browser type, approximate region, timestamps) for security and reliability.</li>
              <li>Cookies or similar technologies where we use them — to remember preferences and measure basic usage.</li>
            </ul>
            <p className="mt-4 font-medium text-[#202124]">From partners and public sources</p>
            <p>
              We may receive weather, air-quality, civic alert, or mapping signals from trusted providers to evaluate whether a
              parametric trigger applies. These feeds do not replace your consent where the law requires it.
            </p>
          </Section>

          <Section id="use" title="How we use information">
            <ul className="list-disc space-y-2 pl-6">
              <li>Provide, maintain, and improve the Services — including onboarding, plan administration, and payouts.</li>
              <li>Detect, prevent, and investigate fraud, abuse, or security incidents.</li>
              <li>Communicate with you about your account, service changes, or support requests.</li>
              <li>Meet legal obligations and respond to lawful requests from authorities.</li>
              <li>Generate aggregated, de-identified analytics that do not identify you.</li>
            </ul>
          </Section>

          <Section id="share" title="When information is shared">
            <p>We do not sell your personal information. We may share information:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="text-[#202124]">With service providers</strong> who assist us (e.g. hosting, SMS, analytics)
                under contracts that require appropriate safeguards.
              </li>
              <li>
                <strong className="text-[#202124]">For legal reasons</strong> if we believe disclosure is required by law,
                regulation, legal process, or to protect rights, safety, and security.
              </li>
              <li>
                <strong className="text-[#202124]">With your direction</strong> — for example, when you ask us to share something
                with a regulator or insurer partner as part of a regulated product.
              </li>
            </ul>
          </Section>

          <Section id="security" title="Security">
            <p>
              We use administrative, technical, and organizational measures designed to protect information — including encryption
              in transit where appropriate, access controls, and monitoring. No method of transmission or storage is 100% secure;
              we encourage strong passwords and device security on your side as well.
            </p>
          </Section>

          <Section id="rights" title="Your choices & rights">
            <p>
              Depending on applicable law, you may have rights to access, correct, delete, or export certain information, or to
              object to or restrict certain processing. To exercise these rights, contact us using the details below. You may also
              have the right to lodge a complaint with a supervisory authority.
            </p>
          </Section>

          <Section id="children" title="Children">
            <p>
              The Services are not directed to children under 18 (or the age of majority in your region). We do not knowingly
              collect personal information from children. If you believe we have, please contact us and we will take appropriate
              steps.
            </p>
          </Section>

          <Section id="changes" title="Changes to this policy">
            <p>
              We may update this Privacy Policy from time to time. We will post the new version here and change the &quot;Last
              updated&quot; date. For material changes, we will provide additional notice as required by law (for example, by SMS,
              email, or in-app message).
            </p>
          </Section>

          <Section id="contact" title="Contact us">
            <p>
              Questions about this policy or your data? Reach GigShield Technologies Pvt. Ltd. through the Contact options on our
              website, or write to the address on file for your jurisdiction. For WhatsApp support, use the same contact entry
              point shown in the app or footer where available.
            </p>
          </Section>
        </div>

        <footer className="mt-16 border-t border-[#dadce0] pt-8 text-center text-sm text-[#5f6368]">
          <p>© {new Date().getFullYear()} GigShield Technologies Pvt. Ltd.</p>
        </footer>
      </div>
    </div>
  );
}
