import { apiPatch } from "./apiClient"
import { isApiServiceUnavailableError } from "./apiErrors"
import { clearApiRootCache, loadApiRoot } from "./apiDiscovery"
import { getAccessToken, setAccessToken } from "./access-token"

type RefreshBody = {
    token?: string
}

// O cookie só renova uma vez: dois separadores ao mesmo tempo deixavam um deles sem sessão.
// Assim o segundo espera e já usa o cookie novo.
function oneTabAtATime<T>(refresh: () => Promise<T>): Promise<T> {
    if (typeof navigator === "undefined" || !navigator.locks) {
        return refresh()
    }
    return navigator.locks.request("mariva-session-refresh", refresh)
}

let restoreInFlight: Promise<boolean> | null = null

// Tenta renovar a sessão com o cookie existente e devolve sucesso ou falha.
export async function tryRestoreSession(): Promise<boolean> {
    if (restoreInFlight) {
        return restoreInFlight
    }
    restoreInFlight = (async () => {
        try {
            const body = await oneTabAtATime(() => apiPatch<RefreshBody>("/sessions/current"))
            if (typeof body?.token !== "string" || body.token.length === 0) {
                return false
            }
            setAccessToken(body.token)
            clearApiRootCache()
            await loadApiRoot(true)
            return true
        } catch (error) {
            if (getAccessToken() && isApiServiceUnavailableError(error)) {
                return true
            }
            return false
        } finally {
            restoreInFlight = null
        }
    })()
    return restoreInFlight
}
