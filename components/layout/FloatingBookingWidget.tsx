"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList } from "lucide-react";

const BBB_REVIEW_BADGE = {
  href: "https://www.bbb.org/pacific-southwest/customer-reviews/roofing-contractors/xrp-roofing-in-phoenix-az-1000165671/add/",
  src: "https://seal-central-northern-western-arizona.bbb.org/customer-reviews/badge-7-bbb-1000165671.png",
  width: 120,
  height: 60,
  className: "h-[42px] sm:h-[50px] w-auto",
};

export default function FloatingBookingWidget() {
  const pathname = usePathname();
  const showEstimateLink = pathname !== "/book";

  return (
    <div className="fixed z-50 right-4 bottom-20 lg:bottom-6 lg:right-6 flex items-center gap-2 sm:gap-3">
      <a
        href={BBB_REVIEW_BADGE.href}
        target="_blank"
        rel="nofollow noopener noreferrer"
        className="block shrink-0 bg-white rounded-xl p-1 sm:p-1.5 shadow-lg ring-1 ring-gray-200 transition-transform duration-200 hover:scale-105"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BBB_REVIEW_BADGE.src}
          style={{ border: 0 }}
          alt="XRP Roofing BBB Business Review"
          width={BBB_REVIEW_BADGE.width}
          height={BBB_REVIEW_BADGE.height}
          className={BBB_REVIEW_BADGE.className}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </a>
      {showEstimateLink && (
        <Link
          href="/book"
          aria-label="Get a free estimate"
          className="relative flex shrink-0 items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-base px-5 py-3.5 rounded-full ring-4 ring-white shadow-[0_8px_30px_rgba(234,88,12,0.55)] hover:scale-105 transition-all"
        >
          <ClipboardList className="w-5 h-5" aria-hidden="true" />
          <span className="hidden sm:inline">Get a Free Estimate</span>
        </Link>
      )}
    </div>
  );
}
