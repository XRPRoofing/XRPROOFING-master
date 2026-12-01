import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, MapPin, Phone } from "lucide-react";
import { PHONE, PHONE_HREF, SITE_URL } from "@/lib/constants";
import {
  EMERGENCY_PHOENIX_DESCRIPTION,
  EMERGENCY_PHOENIX_PATH,
  EMERGENCY_PHOENIX_TITLE,
} from "@/lib/seo";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTASection from "@/components/ui/CTASection";
import FAQSection from "@/components/ui/FAQSection";
import LeadForm from "@/components/ui/LeadForm";
import { BreadcrumbSchema, FAQSchema, LocalBusinessSchema, ServiceSchema } from "@/components/ui/SeoSchema";

const heroImage = "/images/xrp-roofing/2025-01-26-5.jpg";

export const metadata: Metadata = {
  title: EMERGENCY_PHOENIX_TITLE,
  description: EMERGENCY_PHOENIX_DESCRIPTION,
  keywords: [
    "emergency roof repair Phoenix AZ",
    "emergency roof repair Phoenix",
    "emergency roofer Phoenix AZ",
    "Phoenix roof leak emergency",
    "monsoon roof repair Phoenix",
  ],
  alternates: { canonical: `${SITE_URL}${EMERGENCY_PHOENIX_PATH}` },
  robots: { index: true, follow: true },
  openGraph: {
    title: EMERGENCY_PHOENIX_TITLE,
    description: EMERGENCY_PHOENIX_DESCRIPTION,
    url: `${SITE_URL}${EMERGENCY_PHOENIX_PATH}`,
    images: [{ url: heroImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: EMERGENCY_PHOENIX_TITLE,
    description: EMERGENCY_PHOENIX_DESCRIPTION,
    images: [heroImage],
  },
};

const faqs = [
  {
    q: "What counts as an emergency roof repair in Phoenix?",
    a: "Water entering the building, a sagging ceiling, daylight through the roof deck, wind-lifted tile or shingles that leave the underlayment exposed, a puncture from debris, flashing pulled open to the sky, a flat roof holding water against an open seam, or foam left bare to the sun. A dry old stain or a single cracked tile that is not leaking can usually wait for a scheduled inspection.",
  },
  {
    q: "What should I do during an active roof leak before the roofer arrives?",
    a: "Stay off the roof. Move belongings away from the drip, catch water if it is safe, and shut off power to wet fixtures from a dry panel if you can. Photograph the ceiling and any damage you can see from the ground. Do not climb up to nail a tarp during wind, rain, or lightning.",
  },
  {
    q: "Can a Phoenix tile roof leak when the tiles still look intact?",
    a: "Yes. Tile sheds most of the rain, but the underlayment on the deck is the waterproofing. Monsoon wind can shift a tile and drop it back, and heat ages the underlayment long before the tile looks worn. Water then travels under the field and shows up far from the opening.",
  },
  {
    q: "Is a tarp a finished roof repair?",
    a: "No. A tarp or a temporary seal is there to keep the next cell of rain out of the building. Phoenix wind will work on a temporary cover. Permanent repair — matched tile, heat-rated shingles, or a compatible flat or foam detail — is scheduled once the roof can be worked safely.",
  },
  {
    q: "Do you handle emergency repairs on tile, shingle, flat, and foam roofs?",
    a: "Yes. Phoenix houses and businesses use all four. The first visit closes the opening that is letting water in or leaving foam in the sun. The material and the permanent repair depend on what the inspection finds.",
  },
  {
    q: "Will insurance pay for emergency roof repair after a Phoenix storm?",
    a: "That depends on the policy. XRP Roofing photographs the opening and writes down what was done to weatherproof it so you have a record you may share with your insurer. We do not decide coverage.",
  },
];

const breadcrumbItems = [
  { label: "Services", href: "/services" },
  { label: "Emergency Roof Repair", href: "/services/emergency-roof-repair" },
  { label: "Phoenix, AZ" },
];

const firstHour = [
  "Stay off the roof. Wet tile, a steep slope, and monsoon wind are how people get hurt. A fall is a worse emergency than a leak.",
  "Move furniture, electronics, and stored boxes away from the drip. A pan or bucket under active water limits how far it spreads, if you can place it without standing in water.",
  "If water is near a light, a ceiling fan, or an outlet, do not touch the fixture. Turn that breaker off from a dry panel if you can reach it safely.",
  "Photograph the ceiling, the drip, and any roof damage you can see from the ground or a window. A short video of water that is still moving is useful later.",
  "Keep people out of a room with a sagging ceiling. Wet drywall holds water until it lets go.",
  `Call ${PHONE} and describe the roof type if you know it: tile, shingle, flat, or foam. Active leaks and open decks are prioritized ahead of routine scheduling.`,
];

export default function EmergencyRoofRepairPhoenixPage() {
  return (
    <>
      <LocalBusinessSchema cityName="Phoenix" />
      <ServiceSchema
        serviceName="Emergency Roof Repair"
        serviceSlug="emergency-roof-repair"
        description={EMERGENCY_PHOENIX_DESCRIPTION}
        cityName="Phoenix"
        pagePath={EMERGENCY_PHOENIX_PATH}
      />
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={breadcrumbItems} />

      <Breadcrumbs items={breadcrumbItems} />

      <section className="relative min-h-[460px] lg:min-h-[560px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Storm-damaged Phoenix roof being inspected for emergency repair after wind and rain"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/92 via-gray-900/75 to-gray-900/35" />
        </div>
        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 bg-orange-700 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5" />
              Phoenix, AZ
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
              Emergency Roof Repair in Phoenix, AZ
            </h1>
            <p className="text-lg text-gray-200 mb-6 leading-relaxed">
              Active leak, exposed deck, or a roof opened by monsoon wind. XRP Roofing weatherproofs Phoenix homes and buildings first, then schedules the permanent repair. Call {PHONE}.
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
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 rounded-xl font-bold transition-colors border border-white/30"
              >
                Request an Inspection <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <h2 className="text-2xl font-black text-gray-900">When a Phoenix roof problem is an emergency</h2>
                <p>
                  Emergency roof repair in Phoenix is for water that is moving into the building, or for an opening the next storm will use. It is not a loose shingle you noticed on a dry Saturday. Phoenix roofs bake under UV for most of the year. Surface temperatures on a dark roof run high enough to dry out asphalt, crack sealant, and age the underlayment under tile long before the surface looks finished. Then, from about June through September, monsoon outflows bring sudden wind, blowing dust, and short, hard rain. Materials that survived a quiet spring often open on the first strong cell.
                </p>
                <p>
                  Call the same day if water is dripping or streaming inside, a ceiling is sagging, you can see daylight through the deck from the attic, wind has lifted tile or shingles and left the layers underneath exposed, debris has punctured the roof, or flashing has pulled away from a wall, chimney, or skylight so the opening is open to the sky. On a flat roof, water sitting against an open seam or a blocked scupper is the same kind of call. On a foam roof, coating that has torn away matters immediately, because bare foam breaks down in Arizona sun the day it is exposed.
                </p>
                <p>
                  A single cracked tile you can see from the driveway, a stain that is dry and old, or a coating that looks chalky but is not leaking can usually wait for a scheduled inspection. Those are still worth a look before the next storm. They are not the same call as water entering the house tonight. If you are unsure, call {PHONE} and describe what you see. A photo of the ceiling and a photo of the roof from the ground are enough to start. The metro-wide overview of this service is on the{" "}
                  <Link href="/services/emergency-roof-repair" className="font-semibold text-orange-700 hover:text-orange-800">
                    emergency roof repair
                  </Link>{" "}
                  page. This page is the Phoenix-specific version: what the climate does to the roofs that are actually on buildings here.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-3">What to do in the first hour</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The goal before anyone arrives is simple: limit interior damage and do not get hurt. Do not climb the roof to nail a tarp in wind, rain, or lightning. A loose cover becomes a sail and can tear off more material than the storm did.
                </p>
                <ol className="space-y-3">
                  {firstHour.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                      <span className="w-6 h-6 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <h2 className="text-2xl font-black text-gray-900">How Phoenix weather opens each kind of roof</h2>
                <p>
                  The same storm does not fail every roof the same way. Knowing which system you have changes what “closed” means, and it changes what has to happen after the water stops.{" "}
                  <Link href="/locations/phoenix-az" className="font-semibold text-orange-700 hover:text-orange-800">
                    Phoenix roofing
                  </Link>{" "}
                  is a mix of concrete and clay tile, asphalt shingles, flat and low-slope membranes, and spray foam. Many houses have more than one: a tile main roof and a flat section over a patio or an addition.
                </p>

                <h3 className="text-xl font-black text-gray-900 pt-2">Tile</h3>
                <p>
                  Concrete and clay tile is what a lot of Phoenix neighborhoods were built with, including Arcadia, Camelback East, Ahwatukee, and much of North Phoenix. The tile sheds most of the rain and shades what is underneath. It is not the waterproof layer. The underlayment on the deck is. In a monsoon gust, tiles slide, crack at the nose, or leave a gap at a hip or ridge. Water then runs sideways under the field and shows up in the attic far from the missing piece. Heat is the slow half of the same failure. Underlayment in this climate often gives out years before the tile looks worn from the street. An emergency on an older tile roof is frequently a wind-opened gap over underlayment that was already brittle.
                </p>
                <p>
                  The first repair closes that opening so the next cell does not soak the insulation. A later visit decides whether the rest of the underlayment still has life. That is a different project from the emergency, and it is the subject of{" "}
                  <Link href="/blog/phoenix-tile-roofs-fail-inside-out-underlayment-flashing-heat" className="font-semibold text-orange-700 hover:text-orange-800">
                    why Phoenix tile roofs fail from the inside out
                  </Link>{" "}
                  and{" "}
                  <Link href="/blog/tile-roof-repair-lift-relay-or-replace-arizona" className="font-semibold text-orange-700 hover:text-orange-800">
                    whether a tile roof needs a repair, a lift and relay, or a replacement
                  </Link>
                  . Do not walk the tile to “check.” Foot traffic cracks tile that the wind did not.
                </p>

                <h3 className="text-xl font-black text-gray-900 pt-2">Asphalt shingles</h3>
                <p>
                  Asphalt shingles in Phoenix dry out under UV. Tabs that still look attached from the curb can be brittle enough to tear in a haboob or a monsoon outflow. When they go, they leave the felt or the synthetic underlayment — or the deck itself — in the sun. South- and west-facing slopes take the worst of the afternoon heat, so those are the slopes that usually open first.{" "}
                  <Link href="/blog/how-arizona-uv-damages-your-roof" className="font-semibold text-orange-700 hover:text-orange-800">
                    Arizona UV
                  </Link>{" "}
                  is why a shingle roof here often reaches the end of its useful life sooner than the warranty brochure, written for a milder climate, suggests.
                </p>
                <p>
                  Emergency work on a{" "}
                  <Link href="/services/shingle-roofing" className="font-semibold text-orange-700 hover:text-orange-800">
                    shingle roof
                  </Link>{" "}
                  covers the exposed area and, once the wind drops, replaces the torn field with shingles that can handle desert heat. Sealing over a missing section and hoping is not a repair. If the shingles around the opening crumble when they are handled, say so when you call. Matching a patch to a roof that is already at the end of its life is an inspection finding, not a guess from the driveway.
                </p>

                <h3 className="text-xl font-black text-gray-900 pt-2">Flat and low-slope roofs</h3>
                <p>
                  Flat roofs are common on Phoenix commercial buildings, and on plenty of mid-century houses, patio covers, and room additions. They do not shed water the way a tile slope does. Monsoon rain washes a summer of dust toward scuppers and internal drains. A drain that was only partly open handles a sprinkle and fails on a hard cell. The roof holds water, and ponding finds open laps in modified bitumen and built-up roofs, and it sits on TPO seams and patches that have been cooking since May.
                </p>
                <p>
                  The leak on a{" "}
                  <Link href="/services/flat-roofing" className="font-semibold text-orange-700 hover:text-orange-800">
                    flat roof
                  </Link>{" "}
                  is often a seam, a drain flange, or the curb around a rooftop air conditioner, not a hole you can see from the parking lot. Temporary sealing stops the water. A real repair waits until the membrane can dry and the wet insulation, if there is any, can be found. Coating a roof that is still wet, or coating over a seam that is still open, hides the leak and does not close it. Downtown blocks and the warehouse streets along the freeways have large flat roofs where one open curb can wet an office or a storage bay. Those are emergency calls too, not “wait until Monday” calls, if inventory or equipment is getting wet.
                </p>

                <h3 className="text-xl font-black text-gray-900 pt-2">Foam</h3>
                <p>
                  Spray polyurethane foam roofs in Phoenix only stay foam roofs while the coating is intact. The foam itself is not stable in ultraviolet light. If wind, foot traffic, or a failed coating leaves foam exposed, sunlight starts breaking it down the same day, and the next rain has a soft path in. Emergency repair covers the exposed foam and stops water at the puncture or the split. A full recoat is scheduled work, after the roof is stable and dry. If the foam feels soft, looks waterlogged, or is blistered across a wide area, say that on the call so the first visit brings a cover that matches the damage. More on how these systems are built is on the{" "}
                  <Link href="/phoenix-foam-roofing" className="font-semibold text-orange-700 hover:text-orange-800">
                    Phoenix foam roofing
                  </Link>{" "}
                  page, and on{" "}
                  <Link href="/services/roof-coatings" className="font-semibold text-orange-700 hover:text-orange-800">
                    roof coatings
                  </Link>{" "}
                  once the emergency is over and a coating is actually the right next step.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative h-56 rounded-2xl overflow-hidden">
                  <Image
                    src="/images/xrp-roofing/2024-05-09-1.jpg"
                    alt="Roof repair in progress on a Phoenix-area home with damaged sections opened up"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <div className="relative h-56 rounded-2xl overflow-hidden">
                  <Image
                    src="/images/xrp-roofing/2024-07-05.jpg"
                    alt="Concrete tile roof on an Arizona home, the system most Phoenix neighborhoods use"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <h2 className="text-2xl font-black text-gray-900">What the emergency visit does, and what it does not</h2>
                <p>
                  The first visit weatherproofs the building. Depending on the roof, that can mean a secured tarp, a sealant that can set on a damp surface at a flashing, a peel-and-stick patch on a small opening, or a board over a hole in the deck. Photos and a short written note of what was open, and what was done to close it, go with that visit. You can share them with your insurer if you choose to open a claim. Whether the damage is covered is your policy and your carrier’s decision. XRP Roofing does not decide coverage, and nobody should offer to waive a deductible. That is not part of a roof repair.
                </p>
                <p>
                  A tarp or a temporary seal is not the finished repair. Outflow winds and blowing dust will work on a temporary cover, so it should be checked after the next wind event if the permanent work has not happened yet. Permanent{" "}
                  <Link href="/services/roof-repair" className="font-semibold text-orange-700 hover:text-orange-800">
                    roof repair
                  </Link>{" "}
                  is scheduled once the roof can be worked safely and the materials are confirmed: tile that matches the field, shingles rated for high heat, or a membrane detail compatible with the existing flat or foam system. If the temporary opening reveals wet decking or a larger failure, that is documented before the job grows. You should see the added scope in writing before it is done.
                </p>
                <p>
                  After wind, hail, or a limb strike, the emergency and the{" "}
                  <Link href="/services/storm-damage-roofing" className="font-semibold text-orange-700 hover:text-orange-800">
                    storm damage inspection
                  </Link>{" "}
                  are related but not the same. Weatherproofing stops tonight’s water. A roof-level inspection looks for the lifted edges, cracked tile noses, and open flashings that have not leaked yet. The{" "}
                  <Link href="/blog/post-monsoon-roof-checklist-phoenix" className="font-semibold text-orange-700 hover:text-orange-800">
                    post-monsoon roof checklist
                  </Link>{" "}
                  is the right follow-up once the building is dry. A shorter statewide version of the first-hour steps is in{" "}
                  <Link href="/blog/emergency-roof-repair-arizona" className="font-semibold text-orange-700 hover:text-orange-800">
                    emergency roof repair in Arizona
                  </Link>
                  .
                </p>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <h2 className="text-2xl font-black text-gray-900">Where in Phoenix this shows up</h2>
                <p>
                  The storms cross the whole city. The roofs do not match. Older central Phoenix and many mid-century houses still have flat or low-slope sections that pond when a scupper silts up. Arcadia, Camelback East, Ahwatukee, and a lot of North Phoenix are tile, so the emergency is usually a displaced field or a ridge that opened, with the leak showing up inside nowhere near the gap. Laveen and parts of the South Mountain area mix newer tile with shingle, and shingle there fails the way shingle fails everywhere in the Valley: UV first, then wind. Downtown and the industrial blocks add large flat roofs with rooftop equipment, where the leak is a curb or a seam, not a missing shingle.
                </p>
                <p>
                  Daily heat makes the movement worse than in a mild climate. Roofing materials expand all afternoon and contract after sunset. Flashings and sealants that held through a quiet year can open on the first strong outflow. That is why a roof can be “fine” on Friday and leaking on Saturday night without anyone having hit it. If the property is just outside the city limits, the same crews work the metro. Start here if the building is in Phoenix. City pages for{" "}
                  <Link href="/locations/scottsdale-az" className="font-semibold text-orange-700 hover:text-orange-800">Scottsdale</Link>,{" "}
                  <Link href="/locations/tempe-az" className="font-semibold text-orange-700 hover:text-orange-800">Tempe</Link>,{" "}
                  <Link href="/locations/glendale-az" className="font-semibold text-orange-700 hover:text-orange-800">Glendale</Link>, and{" "}
                  <Link href="/locations/mesa-az" className="font-semibold text-orange-700 hover:text-orange-800">Mesa</Link>{" "}
                  cover the neighboring areas.
                </p>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <h2 className="text-2xl font-black text-gray-900">After the water stops</h2>
                <p>
                  Once the opening is closed, look at the attic only if you can do it without stepping through wet drywall. Darkened decking, insulation that is heavy or clumped, and daylight at a pipe or a wall are the signs that water traveled. The stain on the ceiling is often not under the entry point. Water runs along the deck and the framing first. Leave wet insulation in place until someone can see how far it goes. Pulling it out before the source is closed just gives the next rain a cleaner path.
                </p>
                <p>
                  Then decide, from a written inspection, whether the permanent work is a repair or a{" "}
                  <Link href="/services/roof-replacement" className="font-semibold text-orange-700 hover:text-orange-800">
                    roof replacement
                  </Link>
                  . An isolated storm opening on a roof that still has years left is a repair. Repeated leaks, shingles that are brittle across a whole slope, or tile underlayment that has failed in more than one area are replacement conversations. The emergency is the opening that cannot wait. The inspection is the rest of the roof. For{" "}
                  <Link href="/services/tile-roofing" className="font-semibold text-orange-700 hover:text-orange-800">
                    tile
                  </Link>
                  , that often means the tiles come off, the underlayment is replaced, and sound tiles go back. For shingles at the end of their desert life, another patch next to last year’s patch is usually the more expensive path.
                </p>
                <p>
                  XRP Roofing is a licensed and insured roofing contractor serving Phoenix from {PHONE}. There is no substitute for looking at the roof. Describe the leak, the roof type, and whether water is still coming in, and the active opening gets handled before the routine schedule.
                </p>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="bg-orange-700 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-1 text-white">Active leak in Phoenix?</h3>
                <p className="text-orange-100 text-sm mb-4">
                  Call {PHONE}. If you would rather write it down, send the roof type and what the ceiling is doing.
                </p>
                <a
                  href={PHONE_HREF}
                  className="mb-4 inline-flex w-full items-center justify-center gap-2 bg-white text-orange-700 px-4 py-3 rounded-xl font-bold"
                >
                  <Phone className="w-4 h-4" />
                  {PHONE}
                </a>
                <div className="bg-white rounded-xl p-4">
                  <LeadForm compact cityName="Phoenix" />
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-sm">Related pages</h3>
                <ul className="space-y-2">
                  {[
                    { href: "/services/emergency-roof-repair", label: "Emergency roof repair, Phoenix metro" },
                    { href: "/services/roof-repair", label: "Roof repair" },
                    { href: "/services/storm-damage-roofing", label: "Storm damage roofing" },
                    { href: "/services/tile-roofing", label: "Tile roofing" },
                    { href: "/services/shingle-roofing", label: "Shingle roofing" },
                    { href: "/services/flat-roofing", label: "Flat roofing" },
                    { href: "/phoenix-foam-roofing", label: "Foam roofing in Phoenix" },
                    { href: "/locations/phoenix-az", label: "All Phoenix roofing services" },
                    { href: "/blog/emergency-roof-repair-arizona", label: "What to do first, Arizona guide" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="flex items-center gap-2 text-sm text-gray-600 hover:text-orange-600">
                        <CheckCircle className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                        {item.label}
                        <ArrowRight className="w-3 h-3 ml-auto text-gray-400" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={faqs}
        title="Emergency Roof Repair FAQ — Phoenix, AZ"
        subtitle="What counts as an emergency on a Phoenix roof, what to do before the crew arrives, and how tile, shingle, flat, and foam systems differ."
      />

      <CTASection
        title="Active leak or an open roof in Phoenix?"
        subtitle={`Call ${PHONE} for emergency roof repair in Phoenix. Active leaks are prioritized, then the permanent repair is scheduled in writing.`}
      />
    </>
  );
}
