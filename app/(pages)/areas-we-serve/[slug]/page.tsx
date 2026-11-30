import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowRight, FaHeart, FaHouse, FaPhone, FaPlus } from "react-icons/fa6";
import NavigationComponent from "@/app/components/NavSection";
import { pageMetadata, SITE_URL } from "@/lib/MetaData";
import {
    CARE_OPTIONS,
    CARE_OPTIONS_NOTE,
    COMMUNITY_CLOSING,
    TRUST_ITEMS,
    WHY_CONTACT,
    areasWeServe,
    getAreaCity,
    getNearbyAreas,
} from "../cities";

export const dynamicParams = false;

export function generateStaticParams() {
    return areasWeServe.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    const area = getAreaCity(params.slug);
    if (!area) return {};

    return pageMetadata({
        title: area.title.replace(" | AmeriCare Home Health", ""),
        description: area.description,
        path: `/areas-we-serve/${area.slug}`,
    });
}

const careIcons = [FaPlus, FaHeart, FaHouse];

export default function AreaCityPage({ params }: { params: { slug: string } }) {
    const area = getAreaCity(params.slug);
    if (!area) notFound();

    const nearby = getNearbyAreas(area);
    const canonicalUrl = `${SITE_URL}/areas-we-serve/${area.slug}`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: area.title,
        description: area.description,
        url: canonicalUrl,
        about: {
            "@type": "Organization",
            name: "AmeriCare Home Health",
            url: `${SITE_URL}/`,
        },
    };

    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Areas We Serve",
                item: `${SITE_URL}/areas-we-serve`,
            },
            {
                "@type": "ListItem",
                position: 2,
                name: `${area.city}, ${area.state}`,
                item: canonicalUrl,
            },
        ],
    };

    return (
        <div>
            <NavigationComponent />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />

            <div className="relative z-10">
                {/* Hero */}
                <div
                    className="pt-[9.5rem] pb-14 px-6"
                    style={{
                        background:
                            "linear-gradient(135deg, #12352a 0%, #0d261a 55%, #143d2e 100%)",
                    }}
                >
                    <div className="max-w-5xl mx-auto flex flex-col gap-4">
                        <nav
                            aria-label="Breadcrumb"
                            className="text-white/60 text-sm flex flex-wrap gap-2"
                        >
                            <Link href="/areas-we-serve" className="hover:text-mint smooth">
                                Areas We Serve
                            </Link>
                            <span aria-hidden="true">/</span>
                            <span className="text-white/85">
                                {area.city}, {area.state}
                            </span>
                        </nav>
                        <span className="text-[#e9c46a] font-bold tracking-[0.18em] text-xs uppercase">
                            AmeriCare Home Health &middot; {area.city}, Georgia
                        </span>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white text-balance">
                            {area.heroH1}
                        </h1>
                        <p className="text-white/70 text-lg max-w-3xl leading-relaxed">
                            {area.heroLead}
                        </p>
                        <div className="flex flex-wrap gap-3 pt-2">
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

                {/* Community */}
                <section className="py-16 px-6 bg-white">
                    <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
                        <div>
                            <span className="text-leaf font-bold tracking-[0.18em] text-xs uppercase">
                                Your community, your home
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 text-balance">
                                Home care rooted in understanding local families
                            </h2>
                            <p className="text-lg leading-relaxed mt-5 text-ink">
                                {area.communityLead}
                            </p>
                            <p className="leading-relaxed mt-4 text-muted">
                                {area.communityBody}
                            </p>
                            <p className="leading-relaxed mt-4 text-muted">
                                {COMMUNITY_CLOSING}
                            </p>
                        </div>

                        <aside className="bg-cream border border-[#e1e8e1] rounded-2xl p-7">
                            <span className="text-leaf font-bold tracking-[0.16em] text-xs uppercase">
                                {area.panelLabel}
                            </span>
                            <h3 className="text-xl font-bold text-forest mt-2">
                                {area.panelTitle}
                            </h3>
                            <p className="text-muted mt-3 text-sm leading-relaxed">
                                Local landmarks and places that help define the community:
                            </p>
                            <ul className="mt-3 grid gap-2 text-ink text-sm">
                                {area.landmarks.map((landmark) => (
                                    <li key={landmark} className="flex gap-2 items-start">
                                        <span className="text-leaf mt-1.5 w-1.5 h-1.5 rounded-full bg-leaf shrink-0" />
                                        {landmark}
                                    </li>
                                ))}
                            </ul>
                            <a
                                href={area.resourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-leaf font-semibold text-sm mt-5 hover:text-forest smooth"
                            >
                                Explore local history and community information
                                <FaArrowRight className="text-xs" />
                            </a>
                        </aside>
                    </div>
                </section>

                {/* Care options */}
                <section className="py-16 px-6 bg-cream">
                    <div className="max-w-6xl mx-auto">
                        <span className="text-leaf font-bold tracking-[0.18em] text-xs uppercase">
                            Care options
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 text-balance">
                            Home healthcare services families can ask about
                        </h2>
                        <p className="text-muted text-lg leading-relaxed mt-4 max-w-3xl">
                            Every care situation is different. AmeriCare can help explain its
                            services and discuss which options may be appropriate for an
                            individual&apos;s circumstances.
                        </p>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
                            {CARE_OPTIONS.map((option, index) => {
                                const Icon = careIcons[index];
                                return (
                                    <article
                                        key={option.title}
                                        className="bg-white border border-[#e1e8e1] rounded-2xl p-7"
                                    >
                                        <span className="w-11 h-11 rounded-xl bg-mint text-forest grid place-items-center text-lg">
                                            <Icon />
                                        </span>
                                        <h3 className="text-lg font-bold text-forest mt-4">
                                            {option.title}
                                        </h3>
                                        <p className="text-muted text-sm leading-relaxed mt-2">
                                            {option.body}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                        <p className="text-sm text-muted mt-6 max-w-3xl leading-relaxed">
                            {CARE_OPTIONS_NOTE}
                        </p>
                    </div>
                </section>

                {/* Why contact */}
                <section className="py-16 px-6 bg-white">
                    <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
                        <div>
                            <span className="text-leaf font-bold tracking-[0.18em] text-xs uppercase">
                                A family-centered approach
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3">
                                Why contact AmeriCare?
                            </h2>
                            <p className="text-lg leading-relaxed mt-5 text-ink">
                                {WHY_CONTACT.lead}
                            </p>
                            <p className="leading-relaxed mt-4 text-muted">
                                {WHY_CONTACT.body}
                            </p>
                        </div>
                        <div className="bg-mint border border-[#dce9df] rounded-2xl p-7">
                            <span className="w-11 h-11 rounded-xl bg-white text-forest grid place-items-center text-lg">
                                <FaPhone />
                            </span>
                            <h3 className="text-lg font-bold text-forest mt-4">
                                {WHY_CONTACT.cardTitle}
                            </h3>
                            <p className="text-muted text-sm leading-relaxed mt-2">
                                {WHY_CONTACT.cardBody}
                            </p>
                            <div className="flex flex-col gap-2 mt-5 text-sm font-semibold text-forest">
                                <a href="tel:+14044942187" className="hover:text-leaf smooth">
                                    (404) 494-2187
                                </a>
                                <a
                                    href="mailto:support@americareinhome.com"
                                    className="hover:text-leaf smooth"
                                >
                                    support@americareinhome.com
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-16 px-6 bg-cream">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-leaf font-bold tracking-[0.18em] text-xs uppercase">
                            Local questions
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 text-balance">
                            Frequently asked questions about home healthcare in {area.city}
                        </h2>
                        <div className="mt-8 grid gap-3">
                            {area.faqs.map((faq) => (
                                <details
                                    key={faq.q}
                                    className="group bg-white border border-[#e1e8e1] rounded-xl px-5 py-4"
                                >
                                    <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-forest">
                                        {faq.q}
                                        <FaPlus className="text-leaf mt-1 text-sm smooth group-open:rotate-45 shrink-0" />
                                    </summary>
                                    <p className="text-muted text-sm leading-relaxed mt-3">
                                        {faq.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Callout */}
                <section className="py-16 px-6 bg-white">
                    <div className="max-w-6xl mx-auto bg-mint border border-[#dce9df] rounded-2xl px-6 sm:px-10 py-10 flex flex-wrap items-center justify-between gap-6">
                        <div className="max-w-2xl">
                            <h2 className="text-2xl sm:text-3xl font-bold text-forest text-balance">
                                {area.calloutH2}
                            </h2>
                            <p className="text-muted mt-3 leading-relaxed">{area.calloutP}</p>
                        </div>
                        <a
                            href="tel:+14044942187"
                            className="inline-flex items-center gap-2 rounded-full bg-forest text-white font-bold px-6 py-3 text-sm hover:bg-[#174528] smooth"
                        >
                            <FaPhone className="text-base" />
                            Call our team
                        </a>
                    </div>
                </section>

                {/* Nearby communities */}
                {nearby.length > 0 && (
                    <section className="py-16 px-6 bg-cream">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-3xl font-bold text-forest">
                                Nearby communities
                            </h2>
                            <p className="text-muted text-lg leading-relaxed mt-3 max-w-3xl">
                                Explore other Georgia communities in AmeriCare&apos;s
                                service-area directory.
                            </p>
                            <div className="flex flex-wrap gap-3 mt-6">
                                {nearby.map((item) => (
                                    <Link
                                        key={item.slug}
                                        href={`/areas-we-serve/${item.slug}`}
                                        className="rounded-full bg-white border border-[#e1e8e1] px-5 py-2.5 text-sm font-semibold text-forest hover:border-leaf hover:text-leaf smooth"
                                    >
                                        {item.city}, {item.state}
                                    </Link>
                                ))}
                                <Link
                                    href="/areas-we-serve"
                                    className="rounded-full bg-forest text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#174528] smooth"
                                >
                                    All service areas
                                </Link>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
