import type { Metadata } from "next";
import PrintBar from "@/components/resume/PrintBar";
import { pmResume } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "James Wei | Technical Product & Program Leader",
  description: pmResume.summary,
  alternates: { canonical: "https://jameswei.me/resume" },
  openGraph: {
    title: "James Wei — Technical Product & Program Leader",
    description: pmResume.focus,
    url: "https://jameswei.me/resume",
    type: "profile",
  },
};

const contact = [
  { key: "location", node: <span>{pmResume.location}</span> },
  {
    key: "email",
    node: (
      <a className="hover:text-slate-950" href={`mailto:${pmResume.email}`}>
        {pmResume.email}
      </a>
    ),
  },
  {
    key: "phone",
    node: (
      <a className="hover:text-slate-950" href={`tel:${pmResume.phone.replace(/\D/g, "")}`}>
        {pmResume.phone}
      </a>
    ),
  },
  {
    key: "linkedin",
    node: (
      <a className="hover:text-slate-950" href={pmResume.linkedin}>
        {pmResume.linkedinLabel}
      </a>
    ),
  },
  {
    key: "site",
    node: (
      <a className="hover:text-slate-950" href={pmResume.site}>
        {pmResume.siteLabel}
      </a>
    ),
  },
] as const;

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#d6d3d1] px-3 py-6 text-slate-900 print:bg-white print:p-0">
      <style>{`
        @page { size: letter; margin: 0.45in; }
        @media print {
          html, body { background: white !important; }
        }
      `}</style>
      <PrintBar />
      <article className="mx-auto w-full max-w-[8.5in] bg-white px-6 py-7 shadow-[0_24px_70px_rgba(0,0,0,0.18)] print:max-w-none print:px-0 print:py-0 print:shadow-none sm:px-9">
        <header>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
            <h1 className="font-serif text-[2.15rem] leading-none tracking-tight text-slate-950">
              {pmResume.name}
            </h1>
            <p className="font-display text-[13px] font-semibold tracking-tight text-slate-950">
              {pmResume.headline}
            </p>
          </div>
          <p className="mt-1.5 font-display text-[11px] font-medium uppercase tracking-[0.14em] text-sky-800">
            {pmResume.focus}
          </p>
          <p className="mt-2 flex flex-wrap items-center text-[11.5px] text-slate-600">
            {contact.map((item, index) => (
              <span key={item.key} className="inline-flex items-center whitespace-nowrap">
                {index > 0 && (
                  <span className="px-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                )}
                {item.node}
              </span>
            ))}
          </p>
          <p className="mt-2 border-y border-slate-900 py-1.5 text-[11.5px] font-medium tracking-tight text-slate-800">
            {pmResume.proof}
          </p>
        </header>

        <p className="mt-3 text-[12.5px] leading-snug text-slate-800">{pmResume.summary}</p>

        <section className="mt-3.5">
          <h2 className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Experience
          </h2>
          <ul className="mt-1.5 space-y-2.5">
            {pmResume.roles.map((role) => (
              <li key={role.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-slate-200 pb-0.5">
                  <h3 className="text-[13px] font-semibold text-slate-950">
                    {role.title}
                    <span className="font-normal text-slate-500"> · {pmResume.company}</span>
                  </h3>
                  <p className="font-mono text-[10.5px] text-slate-500">{role.period}</p>
                </div>
                <ul className="mt-1 space-y-0.5">
                  {role.highlights.map((highlight) => (
                    <li key={highlight.lead} className="flex gap-1.5 text-[12.25px] leading-snug text-slate-800">
                      <span className="mt-[7px] h-[3px] w-[3px] shrink-0 rounded-full bg-slate-900" aria-hidden="true" />
                      <span>
                        <span className="font-semibold text-slate-950">{highlight.lead}.</span> {highlight.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-3.5">
          <h2 className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Shipped products
          </h2>
          <ul className="mt-1.5 space-y-0.5">
            {pmResume.products.map((product) => (
              <li key={product.name} className="text-[12.25px] leading-snug text-slate-800">
                <a href={product.href} className="font-semibold text-slate-950 hover:text-sky-800">
                  {product.name}
                </a>
                <span className="text-slate-400"> — </span>
                {product.detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-3.5">
          <h2 className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Capabilities
          </h2>
          <ul className="mt-1.5 space-y-0.5">
            {pmResume.skills.map((group) => (
              <li key={group.label} className="text-[12.25px] leading-snug text-slate-800">
                <span className="font-semibold text-slate-950">{group.label}. </span>
                {group.items}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-3.5">
          <h2 className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Education
          </h2>
          <p className="mt-1.5 text-[12.25px] leading-snug text-slate-800">{pmResume.education}</p>
          <p className="text-[12.25px] leading-snug text-slate-600">{pmResume.certifications}</p>
        </section>
      </article>
    </div>
  );
}
