'use client';
import { Wallet } from 'lucide-react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { inter } from '@/lib/fonts';

export function ConnectAppButton({ inline = false }: { inline?: boolean }) {
    const { disconnect, connected, publicKey } = useWallet();
    const { setVisible } = useWalletModal();

    const handleClick = async () => {
        try {
            if (connected) {
                await disconnect();
            } else {
                setVisible(true);
            }
        } catch (err) {
            console.error('Failed to connect:', err);
        }
    };

    return (
        <div className={inline ? 'w-full sm:w-auto flex justify-center' : 'w-full flex justify-center py-32 md:py-48 bg-transparent relative z-20'}>
            <button
                onClick={handleClick}
                className={`flex items-center justify-center gap-3 px-8 h-9 w-60 md:w-72 bg-gradient-to-r from-blue-600 to-blue-800 hover:brightness-110 rounded-xl transition-all text-sm text-white font-semibold shadow-xl shadow-blue-800/20`}
            >
                <Wallet size={15} />
                <span className={`${inter.className} text-white`}>{connected ? (publicKey ? `${publicKey.toBase58().slice(0, 4)}...${publicKey.toBase58().slice(-4)}` : 'CONNECTED') : 'CONNECT APP'}</span>
            </button>
        </div>
    );
}
