import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle,
  ClipboardCheck,
  HardHat,
  Home,
  Package,
  Phone,
  Search,
  Shield,
  Sparkles,
  Truck,
  UserCheck,
  Wrench,
} from "lucide-react";
import { OG_IMAGE, PHONE, PHONE_HREF, SITE_URL } from "@/lib/constants";
import { OUR_PROCESS_DESCRIPTION, OUR_PROCESS_TITLE } from "@/lib/seo";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import TrustBadges from "@/components/ui/TrustBadges";
import { BreadcrumbSchema, HowToSchema, LocalBusinessSchema } from "@/components/ui/SeoSchema";

export const metadata: Metadata = {
  title: OUR_PROCESS_TITLE,
  description: OUR_PROCESS_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/our-process` },
  openGraph: {
    title: OUR_PROCESS_TITLE,
    description: OUR_PROCESS_DESCRIPTION,
    url: `${SITE_URL}/our-process`,
    images: [{ url: OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: OUR_PROCESS_TITLE,
    description: OUR_PROCESS_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const steps = [
  {
    number: 1,
    title: "We inspect the roof",
    icon: Search,
    text: "We come out to your home, get on the roof, and inspect the full system. You get a clear picture of what we find, in plain language, before anyone talks about a scope of work.",
  },
  {
    number: 2,
    title: "Good, Better, and Best options",
    icon: ClipboardCheck,
    text: "We give you a Good, Better, and Best option for repairs or a full replacement. You see the choices side by side and pick the path that fits your roof, your home, and your budget.",
  },
  {
    number: 3,
    title: "We schedule the job",
    icon: Calendar,
    text: "Once you choose the option that works for you, we schedule the work. You know when we are coming and what happens next.",
  },
  {
    number: 4,
    title: "Your project manager is assigned",
    icon: UserCheck,
    text: "We assign our project manager to your house and your project. You have a dedicated contact who stays with the job from scheduling through the final walkthrough.",
  },
  {
    number: 5,
    title: "Materials arrive on the roof",
    icon: Truck,
    text: "Materials get delivered, including rooftop delivery, so the crew has what they need on site when work begins.",
  },
  {
    number: 6,
    title: "Repair or install day",
    icon: Wrench,
    text: "On work day, the crew gets going. Repairs or installation move forward according to the plan you approved.",
  },
  {
    number: 7,
    title: "The clean process",
    icon: Shield,
    featured: true,
    text: "This step matters. We cover your personal belongings, lay good tarps and plastic to protect the property, and use a dump trailer so trash leaves with us. We clean all debris and leave your property cleaner than we found it.",
  },
  {
    number: 8,
    title: "Final walkthrough with you",
    icon: Home,
    text: "We walk the property with you to make sure everything meets your expectations. If anything is not okay, we address it.",
  },
  {
    number: 9,
    title: "Customer satisfaction, 100%",
    icon: Sparkles,
    text: "Our commitment is 100% customer satisfaction. We stay with the details until you are comfortable with the finished work.",
  },
];

const cleanupPoints = [
  {
    title: "Personal belongings covered",
    text: "We cover personal belongings around the work area so dust, debris, and materials stay off the things you care about.",
  },
  {
    title: "Tarps and plastic everywhere they belong",
    text: "Good tarps and plastic go down around the house, landscaping, and walkways so the property stays protected while we work.",
  },
  {
    title: "Dump trailer for the trash",
    text: "Old roofing and job-site trash go into a dump trailer. We haul it away instead of leaving a pile in the driveway.",
  },
  {
    title: "Cleaner than we found it",
    text: "We clean all debris and leave the property cleaner than we saw it the first time. We leave it cleaner than we got it.",
  },
];

const breadcrumbItems = [{ label: "Our Process" }];

export default function OurProcessPage() {
  return (
    <>
      <LocalBusinessSchema />
      <HowToSchema
        name="XRP Roofing customer process"
        description={OUR_PROCESS_DESCRIPTION}
        pagePath="/our-process"
        steps={steps.map((step) => ({ name: step.title, text: step.text }))}
      />
      <BreadcrumbSchema items={breadcrumbItems} />
      <Breadcrumbs items={breadcrumbItems} />

      <section className="relative py-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <Image
            src="/images/xrp-roofing/2025-01-26-3.jpg"
            alt="XRP Roofing crew completing a roofing project in Phoenix, AZ"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="inline-block bg-orange-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            Our Process
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-white mb-6">
            Our Roofing Process, Start to Finish
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            From the first inspection to the final walkthrough, XRP Roofing keeps the job clear, organized, and respectful of your home. Here is what to expect when we repair or replace a roof in the Phoenix area.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-orange-700 hover:bg-orange-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call {PHONE}
            </a>
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border-2 border-white/40 hover:border-white text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors backdrop-blur-sm"
            >
              Get a Free Estimate <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-300">
            XRP Roofing · Arizona ROC #350898 · Licensed and insured
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <TrustBadges variant="dark" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl font-black text-gray-900 mb-3">Nine steps from first visit to a finished roof</h2>
            <p className="text-gray-600 leading-relaxed">
              Every project follows the same homeowner-friendly path: inspect, explain the options, schedule, protect the property, and walk the job with you before we call it complete.
            </p>
          </div>

          <ol className="relative max-w-4xl mx-auto space-y-6">
            <div className="hidden md:block absolute left-7 top-4 bottom-4 w-0.5 bg-orange-100" aria-hidden="true" />
            {steps.map((step) => {
              const Icon = step.icon;
              const featured = Boolean(step.featured);
              return (
                <li
                  key={step.number}
                  id={`step-${step.number}`}
                  className="relative md:pl-20 scroll-mt-28"
                >
                  <div
                    className={`hidden md:flex absolute left-0 top-6 h-14 w-14 items-center justify-center rounded-full font-black text-lg shadow-sm ${
                      featured ? "bg-orange-700 text-white" : "bg-[#0f2156] text-white"
                    }`}
                  >
                    {step.number}
                  </div>
                  <article
                    className={`rounded-2xl p-6 md:p-8 border shadow-sm ${
                      featured
                        ? "bg-orange-50 border-orange-200 ring-2 ring-orange-200"
                        : "bg-white border-gray-100"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`md:hidden flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full font-black ${
                          featured ? "bg-orange-700 text-white" : "bg-[#0f2156] text-white"
                        }`}
                      >
                        {step.number}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className={`w-5 h-5 ${featured ? "text-orange-700" : "text-orange-600"}`} />
                          {featured && (
                            <span className="text-xs font-bold uppercase tracking-wider text-orange-700">
                              Property protection
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">{step.title}</h3>
                        <p className="text-gray-700 leading-relaxed">{step.text}</p>
                        {step.number === 2 && (
                          <p className="mt-3 text-sm text-gray-600">
                            Need a repair or a full replacement? See{" "}
                            <Link href="/services/roof-repair" className="text-orange-700 hover:text-orange-800 font-semibold">
                              roof repair
                            </Link>{" "}
                            and{" "}
                            <Link href="/services/roof-replacement" className="text-orange-700 hover:text-orange-800 font-semibold">
                              roof replacement
                            </Link>
                            .
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="clean-process" className="py-16 bg-[#0f2156] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
                <HardHat className="w-4 h-4" />
                Step 7 · The clean process
              </div>
              <h2 className="text-3xl lg:text-4xl font-black mb-4">
                We protect your home, then leave it cleaner than we found it
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Cleanup is a core part of the job. Before tear-off or repairs begin, we cover personal belongings and put good tarps and plastic all over the work area. Trash goes in a dump trailer. When the roof is done, we pick up every piece of debris.
              </p>
              <ul className="space-y-5">
                {cleanupPoints.map((point) => (
                  <li key={point.title} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-white mb-1">{point.title}</h3>
                      <p className="text-sm text-gray-300 leading-relaxed">{point.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-80 lg:h-[480px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/xrp-roofing/2024-04-29.jpg"
                alt="XRP Roofing crew on a Phoenix job site"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-sm mb-5">
              <Package className="w-7 h-7 text-orange-700" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-4">If anything is not right, we address it</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              After the work and cleanup, we walk the property with you. The final walkthrough is your chance to look at the roof, the yard, and the details that matter to your household. If something does not meet your expectations, we address it.
            </p>
            <p className="text-lg font-bold text-gray-900">
              Customer satisfaction, 100%. That is the standard we hold ourselves to on every project.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-700 to-orange-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-black mb-4 text-white">Ready to start with a free inspection?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-orange-100">
            Call XRP Roofing or request a free estimate. We will come out, inspect the roof, and walk you through Good, Better, and Best options.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg bg-white hover:bg-orange-50 text-orange-700"
            >
              <Phone className="w-5 h-5" />
              Call {PHONE}
            </a>
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-colors border-2 border-white/40 hover:border-white text-white"
            >
              Get a Free Estimate
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
