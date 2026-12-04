import { COMPANY, LEGAL_CONTENT, LEGAL_LAST_UPDATED, type LegalDocId, type LegalLocale } from '@/lib/legal/content';
import { Link } from '@/i18n/routing';

const LABELS: Record<LegalLocale, { updated: string; entity: string; related: string }> = {
    en: { updated: 'Last updated', entity: 'Operated by', related: 'Related documents' },
    es: { updated: 'Última actualización', entity: 'Operado por', related: 'Documentos relacionados' },
};

const ORDER: LegalDocId[] = ['terms', 'privacy', 'disclaimer', 'risks'];

export function toLegalLocale(locale: string): LegalLocale {
    return locale === 'es' ? 'es' : 'en';
}

export function legalMetadata(doc: LegalDocId, locale: string) {
    const content = LEGAL_CONTENT[toLegalLocale(locale)][doc];
    return { title: `${content.title} | Luxor Standard`, description: content.summary };
}

export function LegalPage({ doc, locale }: { doc: LegalDocId; locale: string }) {
    const lang = toLegalLocale(locale);
    const content = LEGAL_CONTENT[lang][doc];
    const labels = LABELS[lang];

    return (
        <main className="min-h-screen bg-black text-white font-sans px-6 pt-32 pb-24">
            <article className="max-w-3xl mx-auto">
                <header className="mb-12 border-b border-white/10 pb-10">
                    <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">{content.title}</h1>
                    <p className="text-white/60 text-lg leading-relaxed font-light">{content.summary}</p>
                    <p className="mt-6 text-xs uppercase tracking-widest text-white/35">
                        {labels.updated}: {LEGAL_LAST_UPDATED[lang]} · {labels.entity}: {COMPANY.name}
                    </p>
                </header>

                <div className="space-y-10">
                    {content.sections.map((section) => (
                        <section key={section.heading}>
                            <h2 className="text-xl font-medium mb-4">{section.heading}</h2>
                            <div className="space-y-4">
                                {section.paragraphs.map((paragraph, i) => (
                                    <p key={i} className="text-white/65 leading-relaxed font-light break-words">{paragraph}</p>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                <nav aria-label={labels.related} className="mt-16 pt-10 border-t border-white/10">
                    <p className="text-xs uppercase tracking-widest text-white/35 mb-4">{labels.related}</p>
                    <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
                        {ORDER.filter((id) => id !== doc).map((id) => (
                            <li key={id}>
                                <Link href={`/${id}`} className="text-white/70 hover:text-white underline underline-offset-4">
                                    {LEGAL_CONTENT[lang][id].title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </article>
        </main>
    );
}
