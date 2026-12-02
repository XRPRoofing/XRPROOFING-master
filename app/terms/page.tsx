import type { Metadata } from "next";
import { PHONE, PHONE_HREF, EMAIL, ADDRESS, SITE_NAME, SITE_URL } from "@/lib/constants";
import { CONVERSATIONAL_SMS_CONSENT, PRIVACY_POLICY_URL, TERMS_OF_SERVICE_URL } from "@/lib/sms-compliance";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${SITE_NAME}`,
  description:
    "XRP Roofing terms, including text-message rules, message frequency, rates, HELP and STOP, and how to reach us.",
  alternates: { canonical: `${SITE_URL}/terms` },
  robots: { index: true, follow: true },
  openGraph: {
    title: `Terms & Conditions | ${SITE_NAME}`,
    url: `${SITE_URL}/terms`,
  },
};

const EFFECTIVE_DATE = "April 16, 2026";

export default function TermsPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block bg-orange-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            Legal
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Effective Date: {EFFECTIVE_DATE}
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 space-y-8 text-gray-700 leading-relaxed">

            <div>
              <p>
                These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use of the {SITE_NAME} website,
                your engagement of our services, and your participation in our SMS/text messaging program.
                By using our website, submitting a service request, or opting in to text messages, you agree to these Terms.
              </p>
            </div>

            <div id="sms-terms" className="scroll-mt-32 bg-orange-50 border border-orange-200 rounded-xl p-6">
              <h2 className="text-2xl font-black text-gray-900 mb-3">
                SMS Terms &amp; Conditions
              </h2>
              <p className="mb-4">
                {SITE_NAME} is a Phoenix-metro roofing contractor, Arizona ROC #350898. This section covers the conversational
                text messages we may send after you ask us about a roof and choose to hear back by text.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-4 mb-2">What these messages are</h3>
              <p>
                Conversational SMS from {SITE_NAME} is a back-and-forth about a request you started. A text may be our reply
                to an estimate or inspection request, help scheduling an appointment or a reminder of a time we already set,
                a project update, a status update on inspection notes you asked us to prepare for an insurance claim, or a
                follow-up question we need answered to keep that request moving. These messages stay tied to that conversation.
                The box on our forms is not a sign-up for advertisements.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-4 mb-2">How you opt in</h3>
              <p>
                You opt in by checking the SMS consent box on a form on our website, including the contact form and free-estimate
                forms. The box is optional. It is unchecked when the page loads, and you can send the form without checking it.
                Consent to receive texts is not a condition of purchase or service. We do not text you unless that box was checked.
                The box reads:
              </p>
              <p className="italic border-l-4 border-orange-400 pl-4 my-3 text-gray-800">
                &ldquo;{CONVERSATIONAL_SMS_CONSENT}&rdquo;
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-4 mb-2">Rates and how often we text</h3>
              <p>
                Message and data rates may apply. Your carrier sets those rates; {SITE_NAME} does not add a fee for the texts.
                Message frequency may vary. One scheduling question can be a short exchange, while an inspection that is booked,
                moved, and then updated can take more messages across the life of that request.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-4 mb-2">Opting out and getting help</h3>
              <p>
                Reply STOP to opt out. After you reply STOP, you will get one confirmation message, and then we will stop
                texting that number unless you opt in again on our website. Reply HELP for assistance. You can also reach
                us by phone at{" "}
                <a href={PHONE_HREF} className="font-medium text-orange-700 underline underline-offset-2">{PHONE}</a>
                {" "}or by email at{" "}
                <a href={`mailto:${EMAIL}`} className="font-medium text-orange-700 underline underline-offset-2 break-all">{EMAIL}</a>.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-4 mb-2">Delivery</h3>
              <p>
                Carriers are not liable for delayed or undelivered messages.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-4 mb-2">Your mobile number</h3>
              <p>
                Mobile numbers and SMS opt-in consent are not shared with or sold to third parties or affiliates for marketing purposes.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-4 mb-2">Related pages</h3>
              <p>
                Read how we handle personal information in our{" "}
                <a href={PRIVACY_POLICY_URL} className="font-medium text-orange-700 underline underline-offset-2 break-all">
                  Privacy Policy ({PRIVACY_POLICY_URL})
                </a>
                . These SMS terms are part of our{" "}
                <a href={TERMS_OF_SERVICE_URL} className="font-medium text-orange-700 underline underline-offset-2 break-all">
                  Terms &amp; Conditions ({TERMS_OF_SERVICE_URL})
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Use of Website</h2>
              <p>
                You agree to use our website only for lawful purposes. You may not attempt to gain unauthorized access, interfere with
                operation of the site, or use it in any way that violates applicable law.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Services &amp; Estimates</h2>
              <p>
                Requests submitted through our website or phone are service inquiries, not binding contracts. Written estimates and
                contracts provided separately govern the scope, price, and warranty of any work performed by {SITE_NAME}.
                All roofing work is performed by licensed and insured personnel in accordance with Arizona Registrar of Contractors requirements.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, photos, and video, is the property of {SITE_NAME} or its
                licensors and is protected by copyright and trademark law. You may not reproduce or redistribute it without permission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Disclaimers</h2>
              <p>
                Information on this website is provided &ldquo;as is&rdquo; for general informational purposes. We make no warranty that
                the site will be error-free or uninterrupted. Any specific roofing advice should be confirmed by an on-site inspection.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, {SITE_NAME} is not liable for any indirect, incidental, special, or consequential
                damages arising out of your use of the website or SMS program. Nothing in these Terms limits any rights you have as a
                consumer that cannot be waived under Arizona law.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Governing Law</h2>
              <p>
                These Terms are governed by the laws of the State of Arizona, without regard to its conflict-of-laws principles.
                Exclusive venue for any dispute is the state or federal courts located in Maricopa County, Arizona.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Changes to These Terms</h2>
              <p>
                We may update these Terms from time to time. The &ldquo;Effective Date&rdquo; at the top indicates the latest revision.
                Continued use of our website or SMS program after a change means you accept the updated Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Contact</h2>
              <ul className="list-none space-y-1">
                <li><strong>{SITE_NAME}</strong></li>
                <li>Arizona ROC #350898</li>
                <li>{ADDRESS}</li>
                <li>Phone: <a href={PHONE_HREF} className="text-orange-700 hover:underline">{PHONE}</a></li>
                <li>Email: <a href={`mailto:${EMAIL}`} className="text-orange-700 hover:underline">{EMAIL}</a></li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
