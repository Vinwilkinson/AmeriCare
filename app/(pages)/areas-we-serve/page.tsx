import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight, FaPhone } from "react-icons/fa6";
import NavigationComponent from "@/app/components/NavSection";
import { pageMetadata } from "@/lib/MetaData";
import { areasWeServe, TRUST_ITEMS } from "./cities";

export const metadata: Metadata = pageMetadata({
    title: "Georgia Areas We Serve",
    description:
        "Explore AmeriCare Home Health's Georgia service-area pages. Find home healthcare information for children and adults in 44 communities across Georgia.",
    path: "/areas-we-serve",
});

export default function AreasWeServePage() {
    return (
        <div>
            <NavigationComponent />

            <div className="relative z-10">
                {/* Hero */}
                <div
                    className="pt-[10rem] pb-14 px-6"
                    style={{
                        background:
                            "linear-gradient(135deg, #12352a 0%, #0d261a 55%, #143d2e 100%)",
                    }}
                >
                    <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-5">
                        <span className="text-[#e9c46a] font-bold tracking-[0.18em] text-xs uppercase">
                            AmeriCare Home Health &middot; Georgia
                        </span>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-balance">
                            Home Healthcare Across the Georgia Communities We Serve
                        </h1>
                        <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
                            Explore local information about home healthcare for children and
                            adults. Select your city to learn about the community, care options
                            and how to connect with AmeriCare.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3 pt-4">
                            <a
                                href="tel:+14044942187"
                                className="inline-flex items-center gap-2 rounded-full bg-mint text-forest font-bold px-6 py-3 text-sm hover:bg-white smooth"
                            >
                                <FaPhone className="text-base" />
                                Call (404) 494-2187
                            </a>
                            <Link
                                href="/check-care-options"
                                className="inline-flex items-center gap-2 rounded-full border border-white/30 text-white font-bold px-6 py-3 text-sm hover:bg-white/10 smooth"
                            >
                                Check Care Options
                                <FaArrowRight className="smooth" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Trust line */}
                <div className="bg-mint border-b border-[#dce9df]">
                    <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap justify-center gap-x-10 gap-y-2 text-forest text-sm font-semibold">
                        {TRUST_ITEMS.map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </div>
                </div>

                {/* Directory */}
                <section className="py-16 px-6 bg-cream">
                    <div className="max-w-6xl mx-auto">
                        <span className="text-leaf font-bold tracking-[0.18em] text-xs uppercase">
                            Our Georgia communities
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 text-balance">
                            Find home healthcare information by city
                        </h2>
                        <p className="text-muted text-lg leading-relaxed mt-4 max-w-3xl">
                            Choose a community below to explore its local history, landmarks and
                            home healthcare information. Contact AmeriCare to confirm current
                            service coverage and availability at your address.
                        </p>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
                            {areasWeServe.map((area) => (
                                <Link
                                    key={area.slug}
                                    href={`/areas-we-serve/${area.slug}`}
                                    className="group flex items-center justify-between gap-4 bg-white border border-[#e1e8e1] rounded-xl px-5 py-4 hover:border-leaf hover:shadow-md smooth"
                                >
                                    <span className="font-semibold text-forest">
                                        {area.city}, {area.state}
                                    </span>
                                    <FaArrowRight className="text-[#67909c] smooth group-hover:translate-x-1 shrink-0" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Callout */}
                <section className="py-16 px-6 bg-white">
                    <div className="max-w-6xl mx-auto bg-mint border border-[#dce9df] rounded-2xl px-6 sm:px-10 py-10 flex flex-wrap items-center justify-between gap-6">
                        <div className="max-w-2xl">
                            <h2 className="text-2xl sm:text-3xl font-bold text-forest text-balance">
                                Have questions about care at home?
                            </h2>
                            <p className="text-muted mt-3 leading-relaxed">
                                Speak with AmeriCare about your family&apos;s situation, the
                                services you are exploring and possible next steps.
                            </p>
                        </div>
                        <a
                            href="tel:+14044942187"
                            className="inline-flex items-center gap-2 rounded-full bg-forest text-white font-bold px-6 py-3 text-sm hover:bg-[#174528] smooth"
                        >
                            <FaPhone className="text-base" />
                            Call AmeriCare
                        </a>
                    </div>
                </section>
            </div>
        </div>
    );
}
