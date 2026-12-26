import type { ReactNode } from 'react';
import { Link } from '@/i18n/routing';
import { DISTRIBUTION, FEE_SPLIT, LXR } from '@/lib/token/lxr';
import { getLuxorCopy } from '@/lib/token/copy';
import { WHITEPAPER } from '@/lib/token/whitepaper';

type Props = { params: Promise<{ locale: string }> };

const lang = (locale: string) => (locale === 'es' ? 'es' : 'en');

export async function generateMetadata({ params }: Props) {
    const w = WHITEPAPER[lang((await params).locale)];
    return { title: `${w.title} | Luxor Standard`, description: w.summary };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section>
            <h2 className="text-xl font-medium mb-4">{title}</h2>
            <div className="space-y-4 text-white/65 leading-relaxed font-light break-words">{children}</div>
        </section>
    );
}

const List = ({ items }: { items: { title: string; desc: string }[] }) => (
    <ul className="space-y-3">
        {items.map((item) => (
            <li key={item.title}><span className="text-white">{item.title}.</span> {item.desc}</li>
        ))}
    </ul>
);

export default async function WhitepaperPage({ params }: Props) {
    const locale = lang((await params).locale);
    const w = WHITEPAPER[locale];
    const c = getLuxorCopy(locale);
    const number = (n: number) => n.toLocaleString(locale === 'es' ? 'es-ES' : 'en-US');
    let n = w.purpose.length;
    const title = (text: string) => `${++n}. ${text}`;

    return (
        <main className="min-h-screen bg-black text-white font-sans px-6 pt-32 pb-24">
            <article className="max-w-3xl mx-auto space-y-12">
                <header className="border-b border-white/10 pb-10">
                    <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">{w.title}</h1>
                    <p className="text-white/60 text-lg leading-relaxed font-light">{w.summary}</p>
                    <p className="mt-6 text-xs uppercase tracking-widest text-white/35">{w.version} · Luxor Intelligence LLC</p>
                    <p className="mt-6 rounded-2xl border border-white/10 p-4 text-sm text-white/60">{w.notice}</p>
                    <p className="mt-6 text-sm text-white/50">{w.labels.official}</p>
                    <p className="font-mono text-sm text-blue-400 break-all">{LXR.mint}</p>
                </header>

                {w.purpose.map((s) => (
                    <Section key={s.heading} title={s.heading}>
                        {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                    </Section>
                ))}

                <Section title={title(c.utility.title)}>
                    <p>{c.utility.subtitle}</p>
                    <List items={c.utility.items} />
                </Section>

                <Section title={title(w.labels.token)}>
                    <ul className="space-y-2">
                        {c.facts.rows.map(([key, value]) => (
                            <li key={key}><span className="text-white">{key}:</span> {value}</li>
                        ))}
                    </ul>
                </Section>

                <Section title={title(w.labels.distribution)}>
                    <p>{c.distribution.subtitle}</p>
                    <ul className="space-y-3">
                        {DISTRIBUTION.map((d) => (
                            <li key={d.id}>
                                <span className="text-white">{c.distribution.vaults[d.id].label}: {number(d.amount)} LXR</span>
                                {' '}({c.distribution.vault} #{d.vault})
                                <span className="block font-mono text-xs text-white/40 break-all">{d.address}</span>
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section title={title(w.labels.fee)}>
                    {c.fee.points.map((p) => <p key={p}>{p}</p>)}
                    <p className="text-white">{c.fee.splitTitle}</p>
                    <ul className="space-y-2">
                        {FEE_SPLIT.map((s) => (
                            <li key={s.id}>{s.percent}% — {c.fee.shares[s.id].label}: {c.fee.shares[s.id].desc}</li>
                        ))}
                    </ul>
                    <p>{c.fee.splitNote}</p>
                </Section>

                <Section title={title(w.labels.emission)}>
                    <p>{c.emission.subtitle}</p>
                    {c.emission.points.map((p) => <p key={p}>{p}</p>)}
                </Section>

                <Section title={title(w.labels.governance)}>
                    <p>{c.authorities.subtitle}</p>
                    <ul className="space-y-2">
                        {c.authorities.rows.map((r) => (
                            <li key={r.power}><span className="text-white">{r.power}:</span> {r.holder}</li>
                        ))}
                    </ul>
                    <p>{c.authorities.note}</p>
                </Section>

                <Section title={title(w.labels.launch)}>
                    <p>{c.launch.subtitle}</p>
                    <List items={c.launch.items} />
                    <p>{c.launch.note}</p>
                </Section>

                <Section title={title(w.labels.vesting)}>
                    <p>{c.vesting.subtitle}</p>
                    <List items={c.vesting.items} />
                </Section>

                <Section title={title(w.sale.heading)}>
                    {w.sale.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </Section>

                <Section title={title(w.labels.limits)}>
                    <List items={c.notEnabled.items} />
                </Section>

                <Section title={title(w.risks.heading)}>
                    {w.risks.paragraphs.map((p) => <p key={p}>{p}</p>)}
                    <p><Link href="/risks" className="text-white underline underline-offset-4">{w.labels.more}</Link></p>
                </Section>
            </article>
        </main>
    );
}
