import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

const outline = 'border border-white/15 text-white rounded-full px-7 py-2.5 text-xs font-semibold hover:border-white/40 transition-all';
const solid = 'bg-white text-black rounded-full px-7 py-2.5 text-xs font-semibold hover:bg-white/90 active:scale-95 transition-all';

/** The footer's "Join the community" block, reused wherever the page invites people to join. */
export const CommunityChannels = ({ compact = false }: { compact?: boolean }) => {
    const tf = useTranslations('Footer');
    return (
        <div className="flex flex-col items-center gap-5 text-center pointer-events-auto">
            {!compact && (
                <div className="space-y-1 max-w-[440px]">
                    <h3 className="text-white text-lg font-sans font-medium tracking-tight">{tf('newsletter_title')}</h3>
                    <p className="text-white/40 text-xs leading-relaxed">{tf('newsletter_desc')}</p>
                </div>
            )}
            <div className="flex flex-wrap justify-center gap-2">
                <a href="https://t.me/luxorstandard" target="_blank" rel="noopener noreferrer" className={compact ? outline : solid}>
                    Telegram
                </a>
                <a href="https://x.com/luxor_standard" target="_blank" rel="noopener noreferrer" className={outline}>
                    X
                </a>
                <Link href="/community" className={outline}>
                    {tf('newsletter_cta')}
                </Link>
            </div>
        </div>
    );
};
