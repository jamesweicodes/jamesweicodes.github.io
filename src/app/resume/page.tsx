import type { Metadata } from "next";
import PrintBar from "@/components/resume/PrintBar";
import { pmResume } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "James Robert Wei | Product Manager Resume",
  description: pmResume.summary,
  alternates: { canonical: "https://jameswei.me/resume" },
  openGraph: {
    title: "James Robert Wei — Product Manager Resume",
    description: pmResume.target,
    url: "https://jameswei.me/resume",
    type: "profile",
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#e7e5e4] px-4 py-8 text-slate-900 print:bg-white print:p-0">
      <PrintBar />
      <article className="mx-auto max-w-[800px] bg-white px-6 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.12)] print:max-w-none print:px-0 print:py-0 print:shadow-none sm:px-10 sm:py-10">
        <header className="border-b border-slate-900 pb-3">
          <h1 className="font-serif text-4xl tracking-tight text-slate-950">{pmResume.name}</h1>
          <p className="mt-1 font-display text-sm font-medium text-sky-700">{pmResume.target}</p>
          <p className="mt-2 flex flex-wrap items-center text-xs leading-relaxed text-slate-600">
            {(
              [
                { key: "location", node: <span>{pmResume.location}</span> },
                {
                  key: "email",
                  node: <a className="hover:text-slate-950" href={`mailto:${pmResume.email}`}>{pmResume.email}</a>,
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
              ] as const
            ).map((item, index) => (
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
        </header>

        <p className="mt-4 text-[13.5px] leading-relaxed text-slate-800">{pmResume.summary}</p>

        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Experience
          </h2>
          <ul className="mt-3 space-y-4">
            {pmResume.roles.map((role) => (
              <li key={role.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-sm font-semibold text-slate-950">{role.title}</h3>
                  <p className="font-mono text-[11px] text-slate-500">{role.period}</p>
                </div>
                <p className="text-[12.5px] text-slate-600">
                  {pmResume.company} · {pmResume.division}
                </p>
                <ul className="mt-1.5 space-y-1">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2 text-[13px] leading-snug text-slate-800">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Selected products
          </h2>
          <ul className="mt-3 space-y-1.5">
            {pmResume.products.map((product) => (
              <li key={product.name} className="text-[13px] leading-snug text-slate-800">
                <a href={product.href} className="font-semibold text-slate-950 hover:text-sky-700">
                  {product.name}
                </a>
                <span className="text-slate-500"> — </span>
                {product.detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Skills
          </h2>
          <ul className="mt-3 space-y-1">
            {pmResume.skills.map((group) => (
              <li key={group.label} className="text-[13px] leading-snug text-slate-800">
                <span className="font-semibold text-slate-950">{group.label}: </span>
                {group.items}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Education
          </h2>
          <p className="mt-3 text-[13px] text-slate-800">{pmResume.education}</p>
          <p className="text-[13px] text-slate-600">{pmResume.certifications}</p>
        </section>
      </article>
    </div>
  );
}
