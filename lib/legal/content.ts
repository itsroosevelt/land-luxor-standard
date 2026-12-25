import { EMAIL } from '@/lib/contact';
/**
 * Legal pages content (Terms, Privacy, Disclaimer, Risks).
 *
 * IMPORTANT: draft prepared from the facts of the LXR token
 * (economy-triple-token/luxor-standard, mainnet 2026-12-03) and the company data
 * provided by the team. It must be reviewed and approved by the project's
 * lawyer before it is published in production.
 */

export type LegalDocId = 'terms' | 'privacy' | 'disclaimer' | 'risks';
export type LegalLocale = 'en' | 'es';

export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDoc = { title: string; summary: string; sections: LegalSection[] };

export const LEGAL_LAST_UPDATED: Record<LegalLocale, string> = {
    en: 'December 25, 2026',
    es: '25 de diciembre de 2026',
};

export const COMPANY = {
    name: 'Luxor Intelligence LLC',
    state: 'Utah',
    address: '470 W 200 N, Salt Lake City, UT 84103, USA',
    email: EMAIL.legal,
    privacyEmail: EMAIL.privacy,
    mint: 'LXRSE83i1qPHw84vxhnsdF99Mkrgm4hEUi5up4GGGdM',
    multisig: 'DEAhLQAFp39AvE5eiU47CRfPCnbjW9AW9Yjov5qDDXtC',
};

const C = COMPANY;

export const LEGAL_CONTENT: Record<LegalLocale, Record<LegalDocId, LegalDoc>> = {
    en: {
        terms: {
            title: 'Terms of Use',
            summary: `These Terms govern your use of this website and of the Luxor Standard (LXR) token information it contains. By using the website you accept them.`,
            sections: [
                { heading: '1. Who we are', paragraphs: [
                    `This website is operated by ${C.name}, a limited liability company organized in the State of ${C.state}, with its address at ${C.address} ("Luxor Intelligence", "Luxor", "we"). Contact: ${C.email}.`,
                    `Luxor Intelligence LLC and Luxor Standard are two different companies. Luxor Standard is the company of the LXR token. At present, Luxor Intelligence LLC controls and administers everything described on this website, including the website, the LXR token, its multisig vaults and the private sale. That control may be transferred gradually, and each change will be announced on this website.`,
                    `Luxor may assign these Terms and the administration of the LXR ecosystem to an affiliated entity. Any such change will be announced on this website.`,
                ]},
                { heading: '2. What LXR is', paragraphs: [
                    `Luxor Standard (LXR) is a utility token on the Solana network (Token-2022 standard, official address ${C.mint}). It is designed to be used as a means of payment and access within applications of the Luxor ecosystem.`,
                    `LXR is not a share, bond, deposit, investment fund, or any other financial instrument. Holding LXR does not give any right to dividends, profits, revenue, interest, repurchase, redemption, ownership of Luxor or of any of its assets, or voting rights in Luxor.`,
                    `Some applications and functions described on this website are still under development and may change, be delayed, or never be launched.`,
                ]},
                { heading: '3. No offer', paragraphs: [
                    `Nothing on this website is an offer to sell, or a solicitation of an offer to buy, securities or any other financial product in any jurisdiction. This website does not run any public sale of LXR.`,
                ]},
                { heading: '4. Private sale', paragraphs: [
                    `The LXR private sale ran from May 15 to October 31, 2026 and is closed. It was managed directly by Luxor, without any launchpad.`,
                    `Contributions to the private sale are not refundable, including if the soft cap of $500,000 is not reached. All funds raised are used for the launch of the ecosystem (initial liquidity, development, security reviews and operations). Luxor may, at its own discretion and without any obligation, contribute its own funds.`,
                    `Funds are held in a Squads multisig wallet that requires 4 of 6 signatures to move them. Tokens are delivered through vesting contracts on Streamflow, according to the plan agreed with each participant, starting January 2, 2027.`,
                ]},
                { heading: '5. Eligibility', paragraphs: [
                    `You must be at least 18 years old and have full legal capacity. You may not use the website to acquire LXR if you are a person or entity subject to sanctions (including the U.S. OFAC lists), or if you reside in, or are a citizen of, a country or region subject to comprehensive sanctions (such as Cuba, Iran, North Korea, Syria, and the Crimea, Donetsk and Luhansk regions), or in any jurisdiction where acquiring or holding crypto-assets is prohibited.`,
                    `You are responsible for complying with the laws of your country, including tax laws.`,
                ]},
                { heading: '6. Token fees and controls', paragraphs: [
                    `Every LXR transfer pays a fee of 1% that is withheld by the Token-2022 program and collected by a Luxor multisig vault. Luxor has publicly committed that the fee will never exceed 2%; any change is announced in advance and takes effect about two Solana epochs later.`,
                    `Collected fees are split by the multisig as follows: 30% to the stablecoin reserve (USDX) vault, 30% to the Excelsior (XLS) vault and 40% to the founder share. The XLS and USDX modules are not active. Holding LXR gives no right to any part of these fees.`,
                    `The mint authority is held by the Luxor multisig (4 of 6 signatures). Under the published policy, 50,625,000 LXR are issued every 5 years starting January 2030. There is no freeze authority: nobody can freeze or remove tokens from a user's wallet.`,
                ]},
                { heading: '7. Third-party services', paragraphs: [
                    `LXR works with third-party services such as the Solana network, wallets (for example Phantom), Squads, Streamflow and Meteora. Luxor does not control these services and is not responsible for their operation, availability or security.`,
                    `When you use a third-party service, its own terms, risks and privacy policy apply. A mention or link does not mean that Luxor recommends or guarantees it.`,
                    `Luxor may restrict or block access to parts of this website from any jurisdiction, at any time, when the law or risk requires it.`,
                ]},
                { heading: '8. No warranties', paragraphs: [
                    `The website and its content are provided "as is" and "as available", without warranties of any kind, express or implied, including accuracy, fitness for a particular purpose, or non-infringement.`,
                ]},
                { heading: '9. Limitation of liability', paragraphs: [
                    `To the maximum extent permitted by law, Luxor, its members, managers and collaborators will not be liable for indirect, incidental, special or consequential damages, or for loss of profits, data or tokens, arising from the use of the website, LXR, or third-party services.`,
                ]},
                { heading: '10. Intellectual property', paragraphs: [
                    `The Luxor names, logos and content of this website belong to Luxor or its licensors. You may not use them without written permission, except to refer to the project accurately.`,
                ]},
                { heading: '11. Changes', paragraphs: [
                    `We may update these Terms. The date at the top shows the latest version. Continued use of the website after a change means you accept it.`,
                ]},
                { heading: '12. Governing law', paragraphs: [
                    `These Terms are governed by the laws of the State of Utah, United States. Any dispute will be submitted to the competent courts of Salt Lake County, Utah, unless the law of your country of residence requires otherwise.`,
                ]},
            ],
        },
        privacy: {
            title: 'Privacy Policy',
            summary: `This policy explains what personal data ${C.name} collects through this website and the LXR private sale, why, and what rights you have.`,
            sections: [
                { heading: '1. Controller', paragraphs: [
                    `${C.name}, ${C.address}. Contact for privacy matters: ${C.privacyEmail}.`,
                ]},
                { heading: '2. Data we collect', paragraphs: [
                    `Contact data you send us (name, email, messages) and, if you subscribe, your newsletter email.`,
                    `Private sale participants: name, country of residence, identity document number, a copy of the identity document, the amount contributed and the Solana wallet address, used to verify identity (KYC) and deliver tokens.`,
                    `Usage data: pages visited, device and browser information, and approximate location, collected through Google Analytics and our hosting providers.`,
                    `Wallet addresses are public on the Solana blockchain. Information recorded on the blockchain cannot be deleted by Luxor.`,
                ]},
                { heading: '3. Why we use it', paragraphs: [
                    `To answer your requests, send updates you asked for, verify identity and prevent fraud, money laundering and sanctions violations, deliver tokens under the private sale, improve the website, and comply with legal obligations.`,
                ]},
                { heading: '4. Who we share it with', paragraphs: [
                    `Service providers that help us operate (for example hosting with Vercel and Google Firebase, Google Analytics, email providers, and identity verification providers), under confidentiality obligations; and authorities when the law requires it. We do not sell your personal data.`,
                ]},
                { heading: '5. Retention', paragraphs: [
                    `We keep identity verification data for as long as anti-money-laundering rules require (generally at least five years after the relationship ends) and other data only for as long as needed for the purposes above.`,
                ]},
                { heading: '6. Security', paragraphs: [
                    `We apply reasonable technical and organizational measures. No system is completely secure. Please do not send identity documents through channels other than those we indicate, and never share your wallet seed phrase or private keys with anyone, including Luxor.`,
                ]},
                { heading: '7. International transfers', paragraphs: [
                    `Luxor is based in the United States. Your data may be processed in the United States and other countries where our providers operate.`,
                ]},
                { heading: '8. Your rights', paragraphs: [
                    `Depending on where you live (for example the EU GDPR, California CCPA, or the data protection laws of Latin American countries), you may have the right to access, correct, delete, restrict or object to the processing of your data, and to data portability. Write to ${C.email}. You may also complain to your local data protection authority.`,
                ]},
                { heading: '9. Cookies', paragraphs: [
                    `We use technologies needed for the website to work. Google Analytics sets analytics cookies only if you accept them in the cookie notice. You can change your choice by clearing the site data in your browser.`,
                ]},
                { heading: '10. Minors', paragraphs: [
                    `The website is not intended for people under 18, and we do not knowingly collect their data.`,
                ]},
            ],
        },
        disclaimer: {
            title: 'Disclaimer',
            summary: `Important information about the content of this website.`,
            sections: [
                { heading: 'Not financial advice', paragraphs: [
                    `The content of this website is for information only. It is not financial, investment, legal or tax advice. Consult your own advisers before making any decision.`,
                ]},
                { heading: 'Not an investment', paragraphs: [
                    `LXR is a utility token for use within the Luxor ecosystem. It is not an investment and gives no right to profits, dividends or any share in Luxor. Do not acquire LXR expecting a profit.`,
                ]},
                { heading: 'Forward-looking statements', paragraphs: [
                    `Plans, roadmaps, products and dates described on this website are intentions, not promises. They may change, be delayed or be cancelled.`,
                ]},
                { heading: 'Third parties', paragraphs: [
                    `Links, videos and mentions of third-party people, companies or platforms are for reference only and do not imply that they endorse, sponsor or are affiliated with Luxor.`,
                ]},
                { heading: 'Official address only', paragraphs: [
                    `The only official LXR token address is ${C.mint}. Luxor will never contact you by direct message to ask for funds, seed phrases or private keys.`,
                ]},
                { heading: 'Translations', paragraphs: [
                    `If there is any difference between language versions of this website, the English version prevails.`,
                ]},
            ],
        },
        risks: {
            title: 'Risk Disclosure',
            summary: `Acquiring or using crypto-assets involves significant risks. Read them carefully. You could lose all the money you contribute.`,
            sections: [
                { heading: 'Total loss and volatility', paragraphs: [
                    `The price of LXR may fall sharply or go to zero. Crypto-asset markets are highly volatile and can be affected by events outside Luxor's control.`,
                ]},
                { heading: 'No market yet', paragraphs: [
                    `As of the date of this document there is no LXR liquidity pool or market price. A market may never develop, and if it does it may have little liquidity, so you might not be able to sell or transfer LXR when you want.`,
                ]},
                { heading: 'Non-refundable contributions', paragraphs: [
                    `Private sale contributions are not refundable, even if the soft cap was not reached. Tokens are delivered gradually through vesting and are not available all at once.`,
                ]},
                { heading: 'Products under development', paragraphs: [
                    `The utility of LXR depends on Luxor applications (such as Roosevelt Super Intelligence (RSI), Royalty, Sterling and RSI Glasses) that are still in development. They may be delayed, change or never launch. XLS, USDX and Luxor Origin (LXRO) are not issued or available.`,
                ]},
                { heading: 'Not money and not insured', paragraphs: [
                    `LXR and other crypto-assets are not legal tender. They are not bank deposits and are not insured by the FDIC, SIPC or any government program.`,
                    `Royalty is not a bank.`,
                ]},
                { heading: 'Token powers held by the multisig', paragraphs: [
                    `The Luxor multisig (4 of 6 signatures) holds the mint authority, the authority to change the transfer fee (public commitment: never above 2%), and the token metadata. A scheduled issuance of 50,625,000 LXR every 5 years from 2030 increases the supply. Tools such as Jupiter or RugCheck may show these powers as warnings.`,
                ]},
                { heading: 'Transfer fee', paragraphs: [
                    `Every LXR transfer, including buys and sells in pools, pays a 1% fee. The recipient receives the amount minus the fee. Collected fees go 30% to the USDX reserve vault, 30% to the Excelsior (XLS) vault and 40% to the founder share; holders receive no part of them.`,
                ]},
                { heading: 'Concentration of supply', paragraphs: [
                    `At creation, the entire supply of 2,025,000,000 LXR was distributed to vaults controlled by the Luxor multisig. Decisions to move those tokens are made by the team and may affect the market.`,
                ]},
                { heading: 'Transactions by the team', paragraphs: [
                    `Luxor Intelligence LLC, its affiliates and members of the team may buy, sell or provide liquidity for LXR, and are under no obligation to do so. These transactions may affect the market price. Do not rely on past transactions as a sign of future ones.`,
                ]},
                { heading: 'Security and technology', paragraphs: [
                    `LXR uses the standard Solana Token-2022 program and third-party programs (Squads, Streamflow, Meteora). These, the Solana network or wallets may fail, be attacked or have errors. An independent security review of the setup is planned before the launch and has not been completed yet.`,
                ]},
                { heading: 'Keys and scams', paragraphs: [
                    `If you lose your wallet keys or seed phrase, you lose your tokens permanently. Beware of fake tokens, websites and people impersonating Luxor. Always verify the official address: ${C.mint}.`,
                ]},
                { heading: 'Regulatory and tax', paragraphs: [
                    `Crypto-asset laws are changing in the United States and other countries. New rules could restrict LXR, its trading or the Luxor applications. Acquiring, holding or using LXR may have tax consequences for you.`,
                ]},
            ],
        },
    },
    es: {
        terms: {
            title: 'Términos de uso',
            summary: `Estos Términos regulan el uso de esta web y de la información sobre el token Luxor Standard (LXR) que contiene. Al usar la web, los aceptas.`,
            sections: [
                { heading: '1. Quiénes somos', paragraphs: [
                    `Esta web la opera ${C.name}, una sociedad de responsabilidad limitada constituida en el estado de ${C.state}, con domicilio en ${C.address} ("Luxor Intelligence", "Luxor", "nosotros"). Contacto: ${C.email}.`,
                    `Luxor Intelligence LLC y Luxor Standard son dos empresas diferentes. Luxor Standard es la empresa del token LXR. Por el momento, Luxor Intelligence LLC controla y administra todo lo descrito en esta web, incluidos la web, el token LXR, sus vaults multisig y la venta privada. Ese control podrá transferirse de forma gradual, y cada cambio se anunciará en esta web.`,
                    `Luxor puede ceder estos Términos y la administración del ecosistema LXR a una entidad afiliada. Cualquier cambio de este tipo se anunciará en esta web.`,
                ]},
                { heading: '2. Qué es LXR', paragraphs: [
                    `Luxor Standard (LXR) es un token de utilidad de la red Solana (estándar Token-2022, dirección oficial ${C.mint}). Está diseñado para usarse como medio de pago y de acceso dentro de las aplicaciones del ecosistema Luxor.`,
                    `LXR no es una acción, un bono, un depósito, un fondo de inversión ni ningún otro instrumento financiero. Tener LXR no da derecho a dividendos, ganancias, ingresos, intereses, recompra, reembolso, propiedad sobre Luxor o sus activos, ni a voto en Luxor.`,
                    `Algunas aplicaciones y funciones descritas en esta web siguen en desarrollo y pueden cambiar, retrasarse o no lanzarse nunca.`,
                ]},
                { heading: '3. Sin oferta', paragraphs: [
                    `Nada en esta web es una oferta de venta ni una solicitud de oferta de compra de valores ni de ningún otro producto financiero en ninguna jurisdicción. Esta web no realiza ninguna venta pública de LXR.`,
                ]},
                { heading: '4. Venta privada', paragraphs: [
                    `La venta privada de LXR se realizó del 15 de mayo al 31 de octubre de 2026 y está cerrada. La gestionó Luxor directamente, sin ninguna plataforma de lanzamiento.`,
                    `Los aportes a la venta privada no son reembolsables, incluso si no se alcanza el soft cap de 500.000 USD. Todo lo recaudado se destina al lanzamiento del ecosistema (liquidez inicial, desarrollo, revisiones de seguridad y operación). Luxor podrá, a su criterio y sin ninguna obligación, aportar fondos propios.`,
                    `Los fondos se custodian en una wallet multisig de Squads que exige 4 de 6 firmas para moverlos. Los tokens se entregan mediante contratos de vesting en Streamflow, según el plan acordado con cada participante, a partir del 2 de enero de 2027.`,
                ]},
                { heading: '5. Requisitos', paragraphs: [
                    `Debes tener al menos 18 años y plena capacidad legal. No puedes usar la web para adquirir LXR si eres una persona o entidad sancionada (incluidas las listas de la OFAC de EE. UU.), si resides o eres ciudadano de un país o región con sanciones integrales (como Cuba, Irán, Corea del Norte, Siria y las regiones de Crimea, Donetsk y Luhansk), o de cualquier jurisdicción donde adquirir o tener criptoactivos esté prohibido.`,
                    `Eres responsable de cumplir las leyes de tu país, incluidas las fiscales.`,
                ]},
                { heading: '6. Comisiones y controles del token', paragraphs: [
                    `Cada transferencia de LXR paga una comisión del 1%, que retiene el programa Token-2022 y cobra un vault multisig de Luxor. Luxor se compromete públicamente a que la comisión nunca supere el 2%; cualquier cambio se anuncia antes y se aplica unas dos epochs de Solana después.`,
                    `El multisig reparte las comisiones cobradas así: 30% al vault de reserva de la stablecoin (USDX), 30% al vault Excelsior (XLS) y 40% a la parte del fundador. Los módulos XLS y USDX no están activos. Tener LXR no da derecho a ninguna parte de estas comisiones.`,
                    `La autoridad de emisión está en el multisig de Luxor (4 de 6 firmas). Según la política publicada, se emiten 50.625.000 LXR cada 5 años a partir de enero de 2030. No existe autoridad de congelamiento: nadie puede congelar ni retirar tokens de la wallet de un usuario.`,
                ]},
                { heading: '7. Servicios de terceros', paragraphs: [
                    `LXR funciona con servicios de terceros como la red Solana, wallets (por ejemplo Phantom), Squads, Streamflow y Meteora. Luxor no controla estos servicios y no responde por su funcionamiento, disponibilidad ni seguridad.`,
                    `Cuando usas un servicio de terceros, se aplican sus propios términos, riesgos y política de privacidad. Mencionarlo o enlazarlo no significa que Luxor lo recomiende ni lo garantice.`,
                    `Luxor puede restringir o bloquear el acceso a partes de esta web desde cualquier jurisdicción, en cualquier momento, cuando la ley o el riesgo lo exijan.`,
                ]},
                { heading: '8. Sin garantías', paragraphs: [
                    `La web y su contenido se ofrecen "tal cual" y "según disponibilidad", sin garantías de ningún tipo, expresas o implícitas, incluidas las de exactitud, idoneidad para un fin concreto o no infracción.`,
                ]},
                { heading: '9. Limitación de responsabilidad', paragraphs: [
                    `En la máxima medida que permita la ley, Luxor, sus miembros, administradores y colaboradores no responderán por daños indirectos, incidentales, especiales o consecuentes, ni por pérdida de ganancias, datos o tokens, derivados del uso de la web, de LXR o de servicios de terceros.`,
                ]},
                { heading: '10. Propiedad intelectual', paragraphs: [
                    `Los nombres, logotipos y contenidos de Luxor en esta web pertenecen a Luxor o a sus licenciantes. No puedes usarlos sin permiso escrito, salvo para referirte al proyecto con exactitud.`,
                ]},
                { heading: '11. Cambios', paragraphs: [
                    `Podemos actualizar estos Términos. La fecha de arriba indica la última versión. Seguir usando la web después de un cambio implica que lo aceptas.`,
                ]},
                { heading: '12. Ley aplicable', paragraphs: [
                    `Estos Términos se rigen por las leyes del estado de Utah, Estados Unidos. Cualquier disputa se someterá a los tribunales competentes del condado de Salt Lake, Utah, salvo que la ley de tu país de residencia exija otra cosa.`,
                ]},
            ],
        },
        privacy: {
            title: 'Política de privacidad',
            summary: `Esta política explica qué datos personales recoge ${C.name} a través de esta web y de la venta privada de LXR, para qué y qué derechos tienes.`,
            sections: [
                { heading: '1. Responsable', paragraphs: [
                    `${C.name}, ${C.address}. Contacto para temas de privacidad: ${C.privacyEmail}.`,
                ]},
                { heading: '2. Datos que recogemos', paragraphs: [
                    `Datos de contacto que nos envías (nombre, email, mensajes) y, si te suscribes, tu email para el boletín.`,
                    `Participantes de la venta privada: nombre, país de residencia, número y copia del documento de identidad, monto aportado y dirección de la wallet de Solana, que se usan para verificar la identidad (KYC) y entregar los tokens.`,
                    `Datos de uso: páginas visitadas, información del dispositivo y del navegador y ubicación aproximada, recogidos con Google Analytics y nuestros proveedores de hosting.`,
                    `Las direcciones de wallet son públicas en la blockchain de Solana. Luxor no puede borrar la información registrada en la blockchain.`,
                ]},
                { heading: '3. Para qué los usamos', paragraphs: [
                    `Para responder tus solicitudes, enviarte las novedades que pediste, verificar tu identidad y prevenir fraude, lavado de dinero y violaciones de sanciones, entregar los tokens de la venta privada, mejorar la web y cumplir obligaciones legales.`,
                ]},
                { heading: '4. Con quién los compartimos', paragraphs: [
                    `Con proveedores que nos ayudan a operar (por ejemplo hosting en Vercel y Google Firebase, Google Analytics, proveedores de email y de verificación de identidad), bajo obligaciones de confidencialidad, y con autoridades cuando la ley lo exija. No vendemos tus datos personales.`,
                ]},
                { heading: '5. Conservación', paragraphs: [
                    `Conservamos los datos de verificación de identidad durante el tiempo que exijan las normas contra el lavado de dinero (en general, al menos cinco años después de terminar la relación) y el resto solo mientras sea necesario para los fines indicados.`,
                ]},
                { heading: '6. Seguridad', paragraphs: [
                    `Aplicamos medidas técnicas y organizativas razonables. Ningún sistema es totalmente seguro. No envíes documentos de identidad por canales distintos a los que te indiquemos, y nunca compartas tu frase semilla ni tus claves privadas con nadie, tampoco con Luxor.`,
                ]},
                { heading: '7. Transferencias internacionales', paragraphs: [
                    `Luxor tiene su sede en Estados Unidos. Tus datos pueden tratarse en Estados Unidos y en otros países donde operan nuestros proveedores.`,
                ]},
                { heading: '8. Tus derechos', paragraphs: [
                    `Según dónde vivas (por ejemplo el RGPD de la UE, la CCPA de California o las leyes de protección de datos de los países de Latinoamérica), puedes tener derecho a acceder, rectificar, suprimir, limitar u oponerte al tratamiento de tus datos, y a la portabilidad. Escríbenos a ${C.email}. También puedes reclamar ante la autoridad de protección de datos de tu país.`,
                ]},
                { heading: '9. Cookies', paragraphs: [
                    `Usamos las tecnologías necesarias para que la web funcione. Google Analytics solo guarda cookies de analítica si las aceptas en el aviso de cookies. Puedes cambiar tu elección borrando los datos del sitio en tu navegador.`,
                ]},
                { heading: '10. Menores', paragraphs: [
                    `La web no está dirigida a menores de 18 años y no recogemos sus datos de forma consciente.`,
                ]},
            ],
        },
        disclaimer: {
            title: 'Aviso legal',
            summary: `Información importante sobre el contenido de esta web.`,
            sections: [
                { heading: 'No es asesoría financiera', paragraphs: [
                    `El contenido de esta web es solo informativo. No es asesoría financiera, de inversión, legal ni fiscal. Consulta a tus propios asesores antes de tomar cualquier decisión.`,
                ]},
                { heading: 'No es una inversión', paragraphs: [
                    `LXR es un token de utilidad para usar dentro del ecosistema Luxor. No es una inversión y no da derecho a ganancias, dividendos ni participación en Luxor. No adquieras LXR esperando obtener beneficios.`,
                ]},
                { heading: 'Declaraciones sobre el futuro', paragraphs: [
                    `Los planes, hojas de ruta, productos y fechas de esta web son intenciones, no promesas. Pueden cambiar, retrasarse o cancelarse.`,
                ]},
                { heading: 'Terceros', paragraphs: [
                    `Los enlaces, videos y menciones de personas, empresas o plataformas de terceros son solo de referencia y no implican que respalden, patrocinen o estén afiliados a Luxor.`,
                ]},
                { heading: 'Solo la dirección oficial', paragraphs: [
                    `La única dirección oficial del token LXR es ${C.mint}. Luxor nunca te escribirá por mensaje directo para pedirte fondos, frases semilla ni claves privadas.`,
                ]},
                { heading: 'Traducciones', paragraphs: [
                    `Si hay diferencias entre las versiones de idioma de esta web, prevalece la versión en inglés.`,
                ]},
            ],
        },
        risks: {
            title: 'Aviso de riesgos',
            summary: `Adquirir o usar criptoactivos implica riesgos importantes. Léelos con atención. Podrías perder todo el dinero que aportes.`,
            sections: [
                { heading: 'Pérdida total y volatilidad', paragraphs: [
                    `El precio de LXR puede caer bruscamente o llegar a cero. Los mercados de criptoactivos son muy volátiles y pueden verse afectados por hechos ajenos a Luxor.`,
                ]},
                { heading: 'Todavía no hay mercado', paragraphs: [
                    `A la fecha de este documento no existe un pool de liquidez ni un precio de mercado de LXR. Puede que nunca se forme un mercado y, si se forma, puede tener poca liquidez, así que quizá no puedas vender o transferir LXR cuando quieras.`,
                ]},
                { heading: 'Aportes no reembolsables', paragraphs: [
                    `Los aportes a la venta privada no son reembolsables, aunque no se haya alcanzado el soft cap. Los tokens se entregan poco a poco mediante vesting y no están disponibles de una sola vez.`,
                ]},
                { heading: 'Productos en desarrollo', paragraphs: [
                    `La utilidad de LXR depende de aplicaciones de Luxor (como Roosevelt Super Intelligence (RSI), Royalty, Sterling y las gafas RSI) que siguen en desarrollo. Pueden retrasarse, cambiar o no lanzarse nunca. XLS, USDX y Luxor Origin (LXRO) no están emitidos ni disponibles.`,
                ]},
                { heading: 'No es dinero ni está asegurado', paragraphs: [
                    `LXR y los demás criptoactivos no son moneda de curso legal. No son depósitos bancarios y no están asegurados por la FDIC, la SIPC ni ningún programa del gobierno.`,
                    `Royalty no es un banco.`,
                ]},
                { heading: 'Poderes del token en el multisig', paragraphs: [
                    `El multisig de Luxor (4 de 6 firmas) tiene la autoridad de emisión, la de cambiar la comisión de transferencia (compromiso público: nunca más del 2%) y la de la metadata del token. Una emisión programada de 50.625.000 LXR cada 5 años desde 2030 aumenta el supply. Herramientas como Jupiter o RugCheck pueden mostrar estos poderes como alertas.`,
                ]},
                { heading: 'Comisión de transferencia', paragraphs: [
                    `Cada transferencia de LXR, incluidas las compras y ventas en pools, paga una comisión del 1%. Quien recibe obtiene el monto menos la comisión. Las comisiones cobradas van 30% al vault de reserva de USDX, 30% al vault Excelsior (XLS) y 40% a la parte del fundador; los holders no reciben ninguna parte.`,
                ]},
                { heading: 'Concentración del supply', paragraphs: [
                    `Al crearse, todo el supply de 2.025.000.000 LXR se repartió en vaults controlados por el multisig de Luxor. Las decisiones de mover esos tokens las toma el equipo y pueden afectar al mercado.`,
                ]},
                { heading: 'Operaciones del equipo', paragraphs: [
                    `Luxor Intelligence LLC, sus afiliadas y miembros del equipo pueden comprar, vender o aportar liquidez de LXR, y no tienen obligación de hacerlo. Estas operaciones pueden afectar el precio de mercado. No tomes operaciones pasadas como señal de operaciones futuras.`,
                ]},
                { heading: 'Seguridad y tecnología', paragraphs: [
                    `LXR usa el programa estándar Token-2022 de Solana y programas de terceros (Squads, Streamflow, Meteora). Estos, la red Solana o las wallets pueden fallar, ser atacados o tener errores. Hay prevista una revisión de seguridad independiente antes del lanzamiento, que todavía no se ha hecho.`,
                ]},
                { heading: 'Claves y estafas', paragraphs: [
                    `Si pierdes las claves o la frase semilla de tu wallet, pierdes tus tokens para siempre. Cuidado con tokens, webs y personas falsas que se hacen pasar por Luxor. Verifica siempre la dirección oficial: ${C.mint}.`,
                ]},
                { heading: 'Regulación e impuestos', paragraphs: [
                    `Las leyes sobre criptoactivos están cambiando en Estados Unidos y en otros países. Nuevas normas podrían restringir LXR, su negociación o las aplicaciones de Luxor. Adquirir, tener o usar LXR puede tener consecuencias fiscales para ti.`,
                ]},
            ],
        },
    },
};
