import { config } from "@/config";

export default function TermsPage() {
  const biz = config.businessName;
  const date = config.legal.termsDate;

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container-wide max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-navy mb-2">Terms & Conditions</h1>
        <p className="text-sm text-muted-foreground mb-10">Last Updated: {date}</p>

        <div className="prose prose-slate max-w-none text-[15px] leading-relaxed space-y-8">

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing and using the {biz} website (the "Site") and submitting any inquiry,
              lead, or estimate request through our online forms, chat widget, or any other
              method, you agree to be bound by these Terms & Conditions ("Terms"). If you do
              not agree, please do not use our Site or services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">2. Services Described</h2>
            <p>
              {biz} provides residential and commercial flooring contractor services in the
              Tampa Bay, {config.stateShort} area, including but not limited to interior painting,
              exterior painting, cabinet refinishing, deck and fence staining, and commercial
              painting. Service descriptions on this Site are for informational purposes only
              and do not constitute a binding service agreement. All work is governed by a
              separate written estimate and contract signed by both parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">3. Estimates & Pricing</h2>
            <p>
              Free estimates provided through this Site or during an in-person visit are
              non-binding until accepted in writing by both parties. Prices are subject to
              change based on project scope, material costs, and site conditions. Any change
              orders or scope additions will be communicated and agreed upon in writing before
              work proceeds.
            </p>
          </section>

          {/* ── A2P SMS TERMS ──────────────────────────────────── */}
          <section className="bg-stone-50 border border-stone-200 rounded-2xl p-6">
            <h2 className="font-display text-2xl font-bold text-navy mb-3">
              4. SMS / Text Messaging Terms (A2P 10DLC)
            </h2>
            <p>
              By providing your phone number on any form on this Site, you expressly consent
              to receive automated and manually sent SMS text messages from {biz}, including
              but not limited to:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Estimate appointment confirmations and reminders</li>
              <li>Scheduling notifications and project updates</li>
              <li>Follow-up communications regarding your inquiry</li>
              <li>Post-project satisfaction check-ins</li>
            </ul>

            <div className="mt-4 p-4 bg-white border border-stone-200 rounded-xl space-y-3 text-sm">
              <div><strong>Program Name:</strong> {biz} Customer Communications</div>
              <div><strong>Message Frequency:</strong> Varies; up to 5 messages per month per active project or inquiry</div>
              <div><strong>Message & Data Rates:</strong> Standard message and data rates may apply</div>
              <div>
                <strong>Opt Out:</strong> Reply <strong>STOP</strong> to any message to unsubscribe.
                You will receive one final confirmation text. No further messages will be sent
                unless you re-opt in.
              </div>
              <div>
                <strong>Help:</strong> Reply <strong>HELP</strong> or contact us at{" "}
                <a href={`tel:${config.phoneRaw}`} className="underline" style={{ color: "var(--color-primary)" }}>
                  {config.phone}
                </a>{" "}
                or{" "}
                <a href={`mailto:${config.email}`} className="underline" style={{ color: "var(--color-primary)" }}>
                  {config.email}
                </a>
              </div>
              <div>
                <strong>Privacy:</strong> We do not sell or share your mobile number with third parties
                for marketing purposes. See our{" "}
                <a href="/privacy-policy" className="underline" style={{ color: "var(--color-primary)" }}>
                  Privacy Policy
                </a>{" "}
                for full details.
              </div>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Consent to receive SMS is not a condition of purchasing any goods or services.
              You may still request an estimate or hire us without consenting to SMS by
              contacting us directly by phone.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">5. Intellectual Property</h2>
            <p>
              All content on this Site, including text, graphics, logos, images, and design
              elements, is the property of {biz} or its content suppliers and is protected
              by applicable intellectual property laws. You may not reproduce, distribute, or
              create derivative works without our express written permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">6. Disclaimer of Warranties</h2>
            <p>
              This Site and its content are provided "as is" and "as available" without any
              warranty of any kind, either express or implied, including but not limited to
              warranties of merchantability, fitness for a particular purpose, or
              non-infringement. We do not warrant that the Site will be uninterrupted,
              error-free, or free of viruses.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">7. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, {biz} shall not be liable
              for any indirect, incidental, special, consequential, or punitive damages arising
              from your use of this Site or any services described herein. Our total liability
              to you for any claim shall not exceed the amount paid by you to {biz} in the
              thirty (30) days preceding the claim.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">8. Third-Party Links</h2>
            <p>
              Our Site may contain links to third-party websites. These links are provided for
              convenience only. We have no control over the content or practices of third-party
              sites and accept no responsibility for them. Accessing third-party sites is at
              your own risk.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">9. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the
              State of Florida, without regard to its conflict of law provisions. Any disputes
              arising from these Terms shall be subject to the exclusive jurisdiction of the
              courts located in Hillsborough County, Florida.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">10. Changes to Terms</h2>
            <p>
              We reserve the right to update or modify these Terms at any time. Changes are
              effective immediately upon posting to the Site. Continued use of the Site after
              changes constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-navy mb-3">11. Contact Us</h2>
            <p>For questions about these Terms, please contact:</p>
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
