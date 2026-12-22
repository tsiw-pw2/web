import { getApiBaseUrl } from "@/infrastructure/config"

// Sem Cloudinary, a API guarda as fotografias no próprio disco e devolve só o caminho.
const LOCAL_AVATARS_PATH = "/uploads/avatars/"

// Resolve avatar apresentação src.
export function resolveAvatarDisplaySrc(url: string | null | undefined, cacheBust?: number | string | null): string {
    const raw = (url ?? "").trim()
    if (raw.length === 0) return ""
    const t = raw.startsWith(LOCAL_AVATARS_PATH) ? `${getApiBaseUrl()}${raw}` : raw
    if (t.startsWith("blob:")) return t
    if (cacheBust == null || cacheBust === "") return t
    const sep = t.includes("?") ? "&" : "?"
    return `${t}${sep}v=${encodeURIComponent(String(cacheBust))}`
}

// Indica se valid avatar URL campo.
export function isValidAvatarUrlField(input: string): boolean {
    const t = input.trim()
    if (t === "" || t.startsWith(LOCAL_AVATARS_PATH)) return true
    if (/^https:\/\/res\.cloudinary\.com\/.+\/image\/upload\/.+/.test(t)) return true
    try {
        const u = new URL(t)
        return u.protocol === "http:" || u.protocol === "https:"
    } catch {
        return false
    }
}
