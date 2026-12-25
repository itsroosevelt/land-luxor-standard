'use client';

import { FC, ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletReadyState } from '@solana/wallet-adapter-base';
import { WalletModalContext } from '@solana/wallet-adapter-react-ui';
import { X } from 'lucide-react';

// The only wallets offered, in this order.
const OPTIONS = [
    { label: 'Phantom', match: /phantom/i, url: 'https://phantom.app/download' },
    { label: 'Fuse', match: /^fuse/i, url: 'https://fusewallet.com' },
    { label: 'Jupiter', match: /^jupiter/i, url: 'https://jup.ag' },
];

function WalletList({ close }: { close: () => void }) {
    const { wallets, select } = useWallet();
    const es = document.documentElement.lang === 'es';

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [close]);

    return createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 px-4" onClick={close}>
            <div role="dialog" aria-modal="true" aria-label="Connect App" onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-[#0a0a0a] p-6">
                <button onClick={close} aria-label={es ? 'Cerrar' : 'Close'} className="absolute right-4 top-4 text-white/60 hover:text-white">
                    <X size={20} />
                </button>
                <h2 className="mb-6 text-center text-xl font-semibold text-white">{es ? 'Conecta tu wallet' : 'Connect your wallet'}</h2>
                <div className="flex flex-col gap-3">
                    {OPTIONS.map(({ label, match, url }) => {
                        const wallet = wallets.find((w) => match.test(w.adapter.name));
                        const ready = wallet && (wallet.readyState === WalletReadyState.Installed || wallet.readyState === WalletReadyState.Loadable);
                        return (
                            <button key={label}
                                onClick={() => {
                                    if (ready) select(wallet.adapter.name);
                                    else window.open(url, '_blank', 'noopener,noreferrer');
                                    close();
                                }}
                                className="flex h-14 items-center gap-3 rounded-2xl border border-white/10 px-4 text-white hover:border-white/30 hover:bg-white/5">
                                {wallet?.adapter.icon
                                    // eslint-disable-next-line @next/next/no-img-element
                                    ? <img src={wallet.adapter.icon} alt="" className="h-8 w-8 rounded-lg" />
                                    : <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold">{label[0]}</span>}
                                <span className="font-semibold">{label}</span>
                                <span className="ml-auto text-xs text-white/50">{ready ? (es ? 'Detectada' : 'Detected') : (es ? 'Instalar' : 'Install')}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>,
        document.body,
    );
}

/** Replaces the default wallet modal, so useWalletModal() keeps working everywhere. */
export const LuxorWalletModalProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const [visible, setVisible] = useState(false);
    return (
        <WalletModalContext.Provider value={{ visible, setVisible }}>
            {children}
            {visible && <WalletList close={() => setVisible(false)} />}
        </WalletModalContext.Provider>
    );
};
