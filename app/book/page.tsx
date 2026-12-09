import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { OG_IMAGE, PHONE, PHONE_HREF, SITE_NAME, SITE_URL } from "@/lib/constants";
import { LocalBusinessSchema } from "@/components/ui/SeoSchema";
import LeadForm from "@/components/ui/LeadForm";

const DESCRIPTION =
  "Request a free roof inspection from XRP Roofing. Call (623) 300-8097 or send the form. We serve the Phoenix metro and will contact you to schedule.";

export const metadata: Metadata = {
  title: "Request a Free Roof Inspection | XRP Roofing",
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/book` },
  openGraph: {
    title: "Request a Free Roof Inspection | XRP Roofing",
    description: DESCRIPTION,
    url: `${SITE_URL}/book`,
    images: [{ url: OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Request a Free Roof Inspection | XRP Roofing",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function BookPage() {
  return (
    <>
      <LocalBusinessSchema />

      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block bg-orange-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            Free Estimate
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Request a Free Roof Inspection
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Call {SITE_NAME} or send the form. We will contact you to schedule a free, no-obligation inspection in the Phoenix metro.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-sm border border-gray-100 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-2">Request an Inspection</h2>
                <p className="text-gray-600 text-sm">
                  Tell us about the roof and how to reach you. We reply within one business hour.
                </p>
              </div>
              <a
                href={PHONE_HREF}
                className="inline-flex shrink-0 items-center justify-center gap-2 bg-orange-700 hover:bg-orange-800 text-white px-6 py-3 rounded-xl font-bold text-base transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call {PHONE}
              </a>
            </div>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
