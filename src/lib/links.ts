export const TG = "https://t.me/vlaidst";
export const GITHUB = "https://github.com/chcode-us";

/** Telegram link that opens a chat with a prefilled message. */
export const tgText = (text: string) => `${TG}?text=${encodeURIComponent(text)}`;

export const isExternal = (href: string) => href.startsWith("http");
