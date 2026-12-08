'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { RiskNotice } from '@/components/legal/RiskNotice';
import { FEE_SPLIT, LINKS, type FeeShareId } from '@/lib/token/lxr';

type ModuleId = 'usdx' | 'xls' | 'lxro';

const FEE_SHARE: Partial<Record<ModuleId, FeeShareId>> = { usdx: 'usdx_reserve', xls: 'excelsior_vault' };

const COPY = {
    en: {
        status: 'Not active — no token issued',
        fundedTitle: 'How it is funded today',
        vault: 'Vault on Solscan',
        conditionsTitle: 'What has to happen before it launches',
        warningTitle: 'Important',
        warning: 'There is no USDX, XLS or LXRO token today. Any token offered under these names is not official. Nothing on this page is an offer or a promise that the module will launch.',
        designTitle: 'Current status',
        back: 'View the LXR token',
        modules: {
            usdx: {
                eyebrow: 'Luxor ecosystem · future module',
                title: 'USDX Stablecoin',
                intro: 'USDX is a planned dollar-referenced stablecoin for payments inside the Luxor ecosystem. It does not exist yet: its design, reserve model and legal framework are still being worked on.',
                funded: '30% of the fees collected from every LXR transfer is sent by the multisig to the stablecoin reserve vault. Those funds accumulate there until the module launches.',
                conditions: [
                    'Full reserve backing defined and verifiable.',
                    'Compliance with the stablecoin rules that apply (in the United States, the GENIUS Act requirements for payment stablecoin issuers).',
                    'Independent audit of the reserve and of the smart contracts.',
                    'Public announcement with the final design before any issuance.',
                ],
            },
            xls: {
                eyebrow: 'Luxor ecosystem · future module',
                title: 'Excelsior (XLS)',
                intro: 'Excelsior (XLS) is a planned module of the Luxor ecosystem. It is still being designed, it is locked and inactive, and no XLS token exists.',
                funded: '30% of the fees collected from every LXR transfer is sent by the multisig to the Excelsior vault. Those funds accumulate there until the module launches.',
                conditions: [
                    'Approval by the community governance process and ratification by the 4-of-6 multisig.',
                    'Legal review of the module and its token before launch.',
                    'Independent audit of the smart contracts.',
                    'Public announcement with the final design before any issuance.',
                ],
            },
            lxro: {
                eyebrow: 'Luxor ecosystem · future token',
                title: 'Luxor Origin (LXRO)',
                intro: 'Luxor Origin (LXRO) is a future token of the Luxor ecosystem. It is in the design phase: its purpose, supply and rules have not been defined yet, and no LXRO token has been created.',
                design: 'LXRO is separate from LXR. Holding LXR does not give any right to receive LXRO, and nothing about LXRO has been sold or reserved for anyone.',
                conditions: [
                    'Final design of the token, its utility and its supply, published before any creation.',
                    'Legal review of the token before launch.',
                    'Independent audit of any contract involved.',
                    'Official announcement on this website and on the channels listed in the LXR token metadata.',
                ],
            },
        },
    },
    es: {
        status: 'No activo: no hay token emitido',
        fundedTitle: 'Cómo se financia hoy',
        vault: 'Vault en Solscan',
        conditionsTitle: 'Qué tiene que pasar antes de lanzarlo',
        warningTitle: 'Importante',
        warning: 'Hoy no existe ningún token USDX, XLS ni LXRO. Cualquier token ofrecido con estos nombres no es oficial. Nada en esta página es una oferta ni una promesa de que el módulo se lanzará.',
        designTitle: 'Estado actual',
        back: 'Ver el token LXR',
        modules: {
            usdx: {
                eyebrow: 'Ecosistema Luxor · módulo futuro',
                title: 'Stablecoin USDX',
                intro: 'USDX es una stablecoin prevista, referenciada al dólar, para pagos dentro del ecosistema Luxor. Todavía no existe: su diseño, su modelo de reservas y su marco legal se están preparando.',
                funded: 'El multisig envía el 30% de las comisiones de cada transferencia de LXR al vault de reserva de la stablecoin. Esos fondos se acumulan allí hasta que el módulo se lance.',
                conditions: [
                    'Respaldo total de reservas definido y verificable.',
                    'Cumplimiento de las normas de stablecoins aplicables (en Estados Unidos, los requisitos de la ley GENIUS para emisores de stablecoins de pago).',
                    'Auditoría independiente de la reserva y de los contratos.',
                    'Anuncio público con el diseño final antes de cualquier emisión.',
                ],
            },
            xls: {
                eyebrow: 'Ecosistema Luxor · módulo futuro',
                title: 'Excelsior (XLS)',
                intro: 'Excelsior (XLS) es un módulo previsto del ecosistema Luxor. Todavía está en diseño, está bloqueado e inactivo, y no existe ningún token XLS.',
                funded: 'El multisig envía el 30% de las comisiones de cada transferencia de LXR al vault Excelsior. Esos fondos se acumulan allí hasta que el módulo se lance.',
                conditions: [
                    'Aprobación mediante el proceso de gobernanza de la comunidad y ratificación del multisig de 4 de 6.',
                    'Revisión legal del módulo y de su token antes del lanzamiento.',
                    'Auditoría independiente de los contratos.',
                    'Anuncio público con el diseño final antes de cualquier emisión.',
                ],
            },
            lxro: {
                eyebrow: 'Ecosistema Luxor · token futuro',
                title: 'Luxor Origin (LXRO)',
                intro: 'Luxor Origin (LXRO) es un token futuro del ecosistema Luxor. Está en fase de diseño: su propósito, su supply y sus reglas todavía no están definidos, y no se ha creado ningún token LXRO.',
                design: 'LXRO es independiente de LXR. Tener LXR no da derecho a recibir LXRO, y nada de LXRO se ha vendido ni reservado para nadie.',
                conditions: [
                    'Diseño final del token, su utilidad y su supply, publicado antes de crearlo.',
                    'Revisión legal del token antes del lanzamiento.',
                    'Auditoría independiente de cualquier contrato que use.',
                    'Anuncio oficial en esta web y en los canales que figuran en la metadata del token LXR.',
                ],
            },
        },
    },
};

export function ModuleStatusPage({ module }: { module: ModuleId }) {
    const locale = useLocale();
    const c = COPY[locale === 'es' ? 'es' : 'en'];
    const m = c.modules[module];
    const shareId = FEE_SHARE[module];
    const share = shareId ? FEE_SPLIT.find((s) => s.id === shareId) : undefined;
    const design = 'design' in m ? m.design : undefined;

    return (
        <main className="min-h-screen bg-black text-white font-sans px-4 sm:px-6 pt-32 pb-24">
            <div className="max-w-3xl mx-auto">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6">{m.eyebrow}</p>
                <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">{m.title}</h1>
                <span className="inline-block px-3 py-1 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-[11px] font-semibold uppercase tracking-widest mb-8">
                    {c.status}
                </span>
                <p className="text-white/65 text-lg leading-relaxed font-light mb-8">{m.intro}</p>
                <RiskNotice align="left" className="mb-12" />

{share && (
                                <section className="mb-10 p-6 md:p-8 rounded-3xl bg-white/[0.03] border border-white/10">
                    <h2 className="text-xl font-medium mb-3">{c.fundedTitle}</h2>
                    <p className="text-white/60 leading-relaxed font-light mb-4">{'funded' in m ? m.funded : ''}</p>
                    <a href={LINKS.solscanAccount(share.address)} target="_blank" rel="noopener noreferrer" className="block font-mono text-xs text-blue-300 hover:text-blue-200 break-all">
                        {c.vault}: {share.address}
                    </a>
                </section>
                )}
                {design && (
                <section className="mb-10 p-6 md:p-8 rounded-3xl bg-white/[0.03] border border-white/10">
                    <h2 className="text-xl font-medium mb-3">{c.designTitle}</h2>
                    <p className="text-white/60 leading-relaxed font-light">{design}</p>
                </section>
                )}

                <section className="mb-10 p-6 md:p-8 rounded-3xl bg-white/[0.03] border border-white/10">
                    <h2 className="text-xl font-medium mb-4">{c.conditionsTitle}</h2>
                    <ul className="space-y-3 list-disc pl-5 text-white/60 font-light leading-relaxed">
                        {m.conditions.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                </section>

                <section className="mb-12 p-6 rounded-3xl bg-red-500/10 border border-red-400/20">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-red-300 mb-2">{c.warningTitle}</h2>
                    <p className="text-red-100/80 text-sm leading-relaxed">{c.warning}</p>
                </section>

                <Link href="/luxor" className="inline-flex px-8 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200">
                    {c.back}
                </Link>
            </div>
        </main>
    );
}
