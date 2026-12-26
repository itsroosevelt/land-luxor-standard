'use client';

import { ReactNode } from 'react';
import { usePathname } from '@/i18n/routing';

/** Hides the site header and footer on the full-page wallet login. They stay mounted. */
export function HideOnConnect({ children }: { children: ReactNode }) {
    return <div className={usePathname() === '/connect' ? 'hidden' : 'contents'}>{children}</div>;
}
