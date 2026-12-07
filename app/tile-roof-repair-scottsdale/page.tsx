import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, MapPin, Phone } from "lucide-react";
import { PHONE, PHONE_HREF, SITE_URL } from "@/lib/constants";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTASection from "@/components/ui/CTASection";
import FAQSection from "@/components/ui/FAQSection";
import LeadForm from "@/components/ui/LeadForm";
import { BreadcrumbSchema, FAQSchema, LocalBusinessSchema, ServiceSchema } from "@/components/ui/SeoSchema";

const pagePath = "/tile-roof-repair-scottsdale";
const heroImage = "/images/xrp-roofing/2024-07-05.jpg";
const title = "Tile Roof Repair in Scottsdale, AZ | XRP";
const description =
  "Tile roof repair in Scottsdale, AZ for cracked tile, ridge mortar, flashing, and leaks under intact tile. Call (623) 300-8097.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "tile roof repair Scottsdale",
    "Scottsdale tile roof repair",
    "tile roof leak Scottsdale AZ",
    "concrete tile repair Scottsdale",
    "clay tile roof repair Scottsdale",
  ],
  alternates: { canonical: `${SITE_URL}${pagePath}` },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}${pagePath}`,
    images: [{ url: heroImage }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [heroImage],
  },
};

const faqs = [
  {
    q: "Can you match the tile already on a Scottsdale house?",
    a: "Often, when that profile is still made. We identify the tile on the roof and bring a sample before any material is ordered. Gainey Ranch, DC Ranch, McCormick Ranch, and many Troon-area associations care about profile and color, so a random close match on the street face is a poor repair. If the original tile has been discontinued, sound pieces can sometimes be moved to the slopes people see. That only works when enough whole tiles are left, and the inspection should say so before you approve the work.",
  },
  {
    q: "The tiles look fine, but there is a ceiling stain. What does that usually mean?",
    a: "On a Scottsdale tile roof, the tile sheds water and the underlayment underneath is what keeps the house dry. A stain with an intact-looking field often means failed underlayment, a cracked pipe jack, or flashing pulled away from a wall or skylight. Water can travel under the tile before it shows up inside, so the stain is not always under the entry point. A roof-level inspection is what separates a local repair from a wider underlayment problem.",
  },
  {
    q: "Do a few cracked tiles mean the whole roof has to be replaced?",
    a: "No. A handful of broken or slipped tiles, a short run of loose ridge mortar, or one leaking penetration is usually a repair when the rest of the system is still sound. Replacement comes up when too many tiles are broken to put back, the profile cannot be matched, or the deck has to be rebuilt across a slope. If the tile is still usable but the waterproofing is failing in more than one area, a lift-and-relay is the middle path.",
  },
  {
    q: "Does a Scottsdale HOA have to approve a tile repair?",
    a: "Many do, even for a repair, when the tile color or profile will change or when the work is visible from the street. The city of Scottsdale does not require tile on every house. The association rules do, and they differ by community. We provide the product name and a sample the committee usually asks to see. The homeowner submits that to the association. We do not start an order that would fail a color review.",
  },
  {
    q: "Does XRP Roofing have a Scottsdale office?",
    a: "No. XRP Roofing is based at 2843 W McDowell Rd in Phoenix and sends crews to Scottsdale. The same phone number covers an active leak and a routine tile inspection: (623) 300-8097.",
  },
];

const breadcrumbItems = [
  { label: "Locations", href: "/locations" },
  { label: "Scottsdale, AZ", href: "/locations/scottsdale-az" },
  { label: "Tile Roof Repair" },
];

const repairItems = [
  {
    title: "Cracked, slipped, or wind-lifted tile",
    text: "Field tiles, rake tiles, and hip pieces that walk off in a monsoon gust. Open desert lots on the north side of town take more wind than a courtyard house in Old Town.",
  },
  {
    title: "Ridge and hip mortar",
    text: "Older concrete tile in McCormick Ranch and Gainey Ranch was often set with mortar on the ridges. When that mortar cracks, the ridge tiles rock and the fastening underneath works loose.",
  },
  {
    title: "Pipe jacks, skylights, and wall metal",
    text: "North Scottsdale houses have a lot of tile-to-stucco transitions: pop-outs, chimneys, and second-story walls. Those details leak before the field tile wears out.",
  },
  {
    title: "A valley that cannot drain",
    text: "Mature trees over McCormick Ranch and Gainey Ranch roofs drop pods and leaves into the valleys. The first hard rain then runs under the tile instead of off the roof.",
  },
];

export default function ScottsdaleTileRoofRepairPage() {
  return (
    <>
      <LocalBusinessSchema cityName="Scottsdale" />
      <ServiceSchema
        serviceName="Tile Roof Repair"
        serviceSlug="tile-roof-repair"
        description="Tile roof repair in Scottsdale, Arizona for cracked concrete and clay tile, ridge mortar, flashing, and underlayment leaks."
        cityName="Scottsdale"
        pagePath={pagePath}
      />
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={breadcrumbItems} />

      <Breadcrumbs items={breadcrumbItems} />

      <section className="relative min-h-[460px] lg:min-h-[560px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Arizona tile roof during repair, with underlayment exposed and concrete tiles stacked on the deck"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/92 via-gray-900/75 to-gray-900/35" />
        </div>
        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-orange-700 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
              <MapPin className="w-4 h-4" />
              Scottsdale tile roofs
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
              Tile Roof Repair in Scottsdale, AZ
            </h1>
            <p className="text-lg text-gray-200 mb-6 leading-relaxed">
              Cracked concrete or clay tile, loose ridge mortar, and leaks that show up while the roof still looks fine from the street. XRP Roofing inspects the tile and the waterproofing under it, then writes down whether the job is a repair, a lift-and-relay, or a replacement.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 bg-orange-700 hover:bg-orange-800 text-white px-7 py-3.5 rounded-xl font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {PHONE}
              </a>
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 rounded-xl font-bold transition-colors border border-white/30"
              >
                Book a free inspection <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-300">
              Licensed and insured. Free inspection and a written estimate. No Scottsdale storefront — crews come from our Phoenix shop at 2843 W McDowell Rd.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-4">
                Scottsdale is not one kind of tile roof
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Concrete tile is the usual roof in{" "}
                  <Link href="/locations/scottsdale-az" className="font-semibold text-orange-700 hover:text-orange-800">
                    Scottsdale
                  </Link>
                  , especially in McCormick Ranch, Gainey Ranch, DC Ranch, and much of North Scottsdale, because those associations specify the profile and the color. Custom homes toward the Troon area are more often clay or a high-profile Spanish tile. The tile can last for decades. The felt or synthetic sheet under it, and the metal at every penetration, usually do not.
                </p>
                <p>
                  South Scottsdale and Old Town are a different stock of houses. Mid-century homes, courtyard houses, and later additions often mix a tile field with a shingle slope or a low-slope patio cover. A leak there is not automatically a tile repair. If the wet area is a shingle slope or a flat section, that work belongs on{" "}
                  <Link href="/services/roof-repair" className="font-semibold text-orange-700 hover:text-orange-800">
                    roof repair
                  </Link>{" "}
                  or{" "}
                  <Link href="/services/flat-roofing" className="font-semibold text-orange-700 hover:text-orange-800">
                    flat roofing
                  </Link>
                  , not on a tile-only scope.
                </p>
                <p>
                  The call we get most often is one of two things. A few tiles are cracked or sitting out of line after wind. Or a ceiling stain appeared while the roof still looks orderly from the driveway. Those are different jobs, and the second one is often the underlayment or a flashing detail. How that failure works is covered in{" "}
                  <Link
                    href="/blog/phoenix-tile-roofs-fail-inside-out-underlayment-flashing-heat"
                    className="font-semibold text-orange-700 hover:text-orange-800"
                  >
                    why tile roofs fail from the inside out
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="relative h-80 lg:h-[420px] rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/images/blog/tile-inside-out/tile-roofs-look-fine-from-above-phoenix.jpg"
                alt="Aerial view of Arizona homes with clay tile roofs that look intact from above"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-3">What a Scottsdale tile repair usually is</h2>
            <p className="text-gray-600 leading-relaxed">
              A repair is the right scope when the problem is in one area and the rest of the roof is still doing its job. We lift the tiles we need to, fix the waterproofing or the metal, and put compatible tile back.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {repairItems.map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-2xl p-6">
                <h3 className="font-black text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-black text-gray-900 mb-4">
                  Repair, lift-and-relay, or a new tile roof
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    A few broken tiles do not decide the project. During the inspection we look under the tile that is already displaced. If the underlayment there is still flexible and the leak has one source, the work stays a repair. If the sheet breaks apart as soon as it is touched, or stains and soft decking show up in unrelated areas, another patch only postpones the same leak.
                  </p>
                  <p>
                    The middle path on a Scottsdale tile roof is a lift-and-relay. The existing tile comes off, the old underlayment and the failed flashings come off, the deck is checked, new waterproofing goes down, and the sound tile goes back. That is the usual conversation in Gainey Ranch, McCormick Ranch, and the earlier parts of DC Ranch, where the tile still has years left and the layer under it does not. The full comparison is in{" "}
                    <Link
                      href="/blog/tile-roof-repair-lift-relay-or-replace-arizona"
                      className="font-semibold text-orange-700 hover:text-orange-800"
                    >
                      repair, lift-and-relay, or replace
                    </Link>
                    .
                  </p>
                  <p>
                    A full{" "}
                    <Link href="/services/roof-replacement" className="font-semibold text-orange-700 hover:text-orange-800">
                      roof replacement
                    </Link>{" "}
                    is the path when too many tiles are broken to reinstall, the profile is discontinued and a close match will not pass the association, or a slope of decking has to be replaced.{" "}
                    <Link href="/services/tile-roofing" className="font-semibold text-orange-700 hover:text-orange-800">
                      Tile roofing
                    </Link>{" "}
                    covers new tile and underlayment work across the metro. This page is the repair decision for Scottsdale houses.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    title: "Repair",
                    text: "One area. The surrounding underlayment is still serviceable. Broken tile, a short ridge, or a single flashing.",
                  },
                  {
                    title: "Lift and relay",
                    text: "The tile is worth keeping. The waterproofing and the metals under it are not. Sound tiles go back on.",
                  },
                  {
                    title: "Replace",
                    text: "The tile cannot be saved or matched, or the deck has to be rebuilt. New underlayment and new tile.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-orange-50 rounded-2xl p-5">
                    <h3 className="font-black text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="relative h-72 rounded-3xl overflow-hidden">
                <Image
                  src="/images/blog/tile-repair-relay-replace/tile-lift-and-relay-new-underlayment-phoenix.jpg"
                  alt="Crew installing new underlayment during a tile lift-and-relay, with the existing tile stacked on the roof"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
              <p className="text-sm text-gray-500 -mt-4">
                A lift-and-relay sets the existing tile aside, replaces the waterproofing, and puts the usable tile back. The photo is an Arizona project, not labeled as a specific Scottsdale address.
              </p>

              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-3">
                  Color and profile come before the order
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  The city does not require tile on every house. Many Scottsdale associations do, and they review the profile and the color even when the work is a repair. We identify what is on the roof now and give you the product name and a sample the committee usually asks to see. You submit that. We do not order a &quot;close enough&quot; tile for the street slope and hope it passes. If the original piece is discontinued, the inspection should say whether enough sound tiles can be moved to the visible slopes. That is a materials question, not a guess from the curb.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-3">Where the houses differ</h2>
                <ul className="space-y-3 text-gray-700 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-1" />
                    <span>
                      <strong className="text-gray-900">McCormick Ranch and Gainey Ranch.</strong> Mature concrete tile, mortar ridges, and trees over the valleys. Leaks here are often a ridge, a valley, or underlayment that has dried out under tile that still has its color.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-1" />
                    <span>
                      <strong className="text-gray-900">DC Ranch and the Troon area.</strong> Larger roofs, more hips and valleys, and design review that is strict about profile. Wind off the open desert moves ridge and rake tiles that a sheltered lot would keep.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-1" />
                    <span>
                      <strong className="text-gray-900">Old Town and South Scottsdale.</strong> More mixed roofs. Confirm the wet slope is actually tile before anyone writes a tile repair. A flat addition is a different system.
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-3">What the inspection includes</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Someone has to get on the roof. From the driveway, a tile field hides slipped pieces on the back slope and says nothing about the sheet underneath. The visit covers the slopes that are safe to walk, photos of broken and displaced tile, ridges and hips, valleys, pipe penetrations, skylights, and wall flashing, plus the underlayment where a tile is already out of place. You get a written note of what failed and which scope fits. If the roof does not need work, that is the finding.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  For an active leak, call{" "}
                  <a href={PHONE_HREF} className="font-semibold text-orange-700 hover:text-orange-800">
                    {PHONE}
                  </a>{" "}
                  and say the water is coming in, so it is scheduled ahead of a routine inspection. You can also{" "}
                  <Link href="/book" className="font-semibold text-orange-700 hover:text-orange-800">
                    book a free inspection
                  </Link>{" "}
                  or send the form on this page. We reply within one business hour.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-900 rounded-2xl p-6 text-white">
                <h2 className="font-bold text-lg mb-1">Free inspection in Scottsdale</h2>
                <p className="text-gray-400 text-sm mb-4">
                  Call{" "}
                  <a href={PHONE_HREF} className="text-white font-semibold hover:text-orange-300">
                    {PHONE}
                  </a>{" "}
                  or send this form. We reply within one business hour.
                </p>
                <LeadForm compact cityName="Scottsdale" />
              </div>
              <div className="bg-gray-50 rounded-2xl p-5">
                <h2 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">Related pages</h2>
                <ul className="space-y-2 text-sm">
                  {[
                    { href: "/locations/scottsdale-az", label: "Roofing in Scottsdale" },
                    { href: "/services/tile-roofing", label: "Tile roofing in the Phoenix metro" },
                    { href: "/services/roof-repair", label: "Roof repair" },
                    { href: "/services/roof-replacement", label: "Roof replacement" },
                    { href: "/blog/tile-roof-repair-lift-relay-or-replace-arizona", label: "Repair, lift-and-relay, or replace" },
                    { href: "/blog/phoenix-tile-roofs-fail-inside-out-underlayment-flashing-heat", label: "Why tile roofs fail from the inside" },
                    { href: "/book", label: "Book a free inspection" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-gray-700 hover:text-orange-700 font-medium">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-56 rounded-2xl overflow-hidden">
                <Image
                  src="/images/blog/tile-inside-out/tile-roof-wall-flashing-transition-arizona.jpg"
                  alt="Tile roof meeting a stucco wall, with metal flashing along the transition"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-xl font-black text-gray-900 mb-4 text-center">Also serving nearby tile roofs</h2>
          <p className="text-center text-gray-600 text-sm max-w-2xl mx-auto mb-6">
            The same concrete and clay details show up next door. Paradise Valley estates and Fountain Hills hillside houses are a short trip from North Scottsdale. Phoenix, including Arcadia, is on the other side of the city line.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              { href: "/locations/paradise-valley-az", label: "Paradise Valley" },
              { href: "/locations/fountain-hills-az", label: "Fountain Hills" },
              { href: "/locations/phoenix-az", label: "Phoenix" },
              { href: "/locations/mesa-az", label: "Mesa" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-orange-600 bg-white border border-gray-200 hover:border-orange-200 px-4 py-2 rounded-full transition-colors"
              >
                <MapPin className="w-3 h-3 text-orange-400" />
                {item.label}, AZ
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        faqs={faqs}
        title="Scottsdale tile roof repair questions"
        subtitle="Matching tile, stains under a roof that looks fine, and what an association usually asks to see."
      />

      <CTASection
        title="Need a tile roof looked at in Scottsdale?"
        subtitle={`Call ${PHONE} or book a free inspection. You get a written finding before any work is approved.`}
      />
    </>
  );
}
