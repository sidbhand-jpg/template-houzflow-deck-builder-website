import { config } from "@/config";

export default function PrivacyPolicyPage() {
  const biz = config.businessName;
  const date = config.legal.privacyPolicyDate;

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container-wide max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-navy mb-2">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-10">Last Updated: {date}</p>

        <div className="prose prose-slate max-w-none text-[15px] leading-relaxed space-y-8">

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">1. Introduction</h2>
            <p>
              {biz} ("Company," "we," "us," or "our") is committed to protecting the privacy of
              individuals who visit our website and submit inquiries through our online forms and
              chat widget. This Privacy Policy describes how we collect, use, disclose, and
              safeguard your information in connection with our flooring contractor services.
            </p>
            <p>
              By using our website or submitting a contact form, you agree to the terms of this
              Privacy Policy. If you do not agree, please do not use our website or submit any
              forms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">2. Information We Collect</h2>
            <p>We may collect the following types of personal information:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Contact Information:</strong> Name, phone number, email address, and service address.</li>
              <li><strong>Project Information:</strong> Type of painting service requested, project description, and preferred scheduling.</li>
              <li><strong>Usage Data:</strong> Pages visited, time on site, browser type, and IP address collected automatically via cookies or analytics tools.</li>
              <li><strong>Communications:</strong> Any messages or content you send to us through our contact forms or chat widget.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">3. How We Use Your Information</h2>
            <p>We use the information collected to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Respond to your estimate requests and inquiries</li>
              <li>Schedule and deliver our flooring services</li>
              <li>Send appointment confirmations and project-related communications</li>
              <li>
                Send SMS text messages if you provide your phone number and opt in —
                see the <strong>SMS / Text Messaging</strong> section below for full details
              </li>
              <li>Improve our website and customer experience</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          {/* ── A2P / SMS COMPLIANCE SECTION ───────────────────── */}
          <section className="bg-stone-50 border border-stone-200 rounded-2xl p-6">
            <h2 className="font-display text-2xl font-bold text-navy mb-3">
              4. SMS / Text Messaging (A2P 10DLC Compliance)
            </h2>
            <p className="font-semibold text-navy mb-3">
              By providing your phone number and submitting a form on this website, you consent
              to receive SMS text messages from {biz}.
            </p>

            <h3 className="font-semibold text-navy mt-4 mb-1">Types of messages we may send:</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Estimate appointment confirmations and reminders</li>
              <li>Project scheduling updates</li>
              <li>Follow-up messages regarding your inquiry</li>
              <li>Customer satisfaction check-ins after project completion</li>
            </ul>

            <h3 className="font-semibold text-navy mt-4 mb-1">Message frequency:</h3>
            <p>Message frequency varies. You may receive up to 5 messages per month related to your inquiry or active project.</p>

            <h3 className="font-semibold text-navy mt-4 mb-1">Costs:</h3>
            <p>Message and data rates may apply depending on your mobile carrier plan.</p>

            <h3 className="font-semibold text-navy mt-4 mb-1">How to opt out:</h3>
            <p>
              You may opt out of SMS communications at any time by replying <strong>STOP</strong> to
              any message you receive from us. After opting out, you will receive one final
              confirmation message and will not receive further SMS messages unless you opt in again.
            </p>

            <h3 className="font-semibold text-navy mt-4 mb-1">Help:</h3>
            <p>
              Reply <strong>HELP</strong> to any message for assistance, or contact us directly at{" "}
              <a href={`tel:${config.phoneRaw}`} className="underline" style={{ color: "var(--color-primary)" }}>
                {config.phone}
              </a>{" "}
              or{" "}
              <a href={`mailto:${config.email}`} className="underline" style={{ color: "var(--color-primary)" }}>
                {config.email}
              </a>.
            </p>

            <p className="mt-4 font-semibold text-navy">
              We do not sell, share, or use your mobile number for any purpose other than the
              direct communications described above. Your information will not be shared with
              third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">5. How We Share Your Information</h2>
            <p>We do not sell your personal information. We may share it with:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Service providers:</strong> CRM, scheduling, and communication tools used to operate our business (e.g., webhook automation services)</li>
              <li><strong>Legal authorities:</strong> If required by law, court order, or to protect our rights</li>
            </ul>
            <p>All third-party providers are required to handle your data in accordance with applicable privacy laws.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">6. Cookies & Analytics</h2>
            <p>
              Our website may use cookies and similar tracking technologies (e.g., Google Analytics)
              to understand how visitors use our site. You can control cookie settings in your
              browser. Disabling cookies may limit certain website functionality.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">7. Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the purposes
              described in this policy, comply with legal obligations, and resolve disputes. Contact
              data is typically retained for up to 3 years after your last interaction with us.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">8. Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your personal information</li>
              <li>Opt out of SMS communications (reply STOP)</li>
              <li>Withdraw consent at any time</li>
            </ul>
            <p>
              To exercise any of these rights, contact us at{" "}
              <a href={`mailto:${config.email}`} className="underline" style={{ color: "var(--color-primary)" }}>
                {config.email}
              </a>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">9. Children's Privacy</h2>
            <p>
              Our website and services are not directed to children under 13. We do not knowingly
              collect personal information from children. If you believe we have inadvertently
              collected such information, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will post the revised policy
              on this page with an updated "Last Updated" date. Continued use of our website after
              changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">11. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, contact us at:</p>
            <div className="mt-3 p-4 bg-stone-50 rounded-xl border border-stone-200">
              <div className="font-semibold text-navy">{biz}</div>
              <div>{config.address}</div>
              <div>
                <a href={`tel:${config.phoneRaw}`} className="underline" style={{ color: "var(--color-primary)" }}>
                  {config.phone}
                </a>
              </div>
              <div>
                <a href={`mailto:${config.email}`} className="underline" style={{ color: "var(--color-primary)" }}>
                  {config.email}
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
