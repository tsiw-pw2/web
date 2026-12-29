import type { CampaignDetails } from "@/modules/campaigns/types/details"
import { profileIsAdmin } from "@/modules/auth/lib/profileCapabilities"
import type { SettingsProfile } from "@/modules/settings/types/profile"

// Verifica se é possível registar recolha (quem gere a campanha ou tem a inscrição confirmada).
export function canRecordWasteCollection(
    campaign: CampaignDetails | null,
    profile: SettingsProfile | null,
): boolean {
    if (!campaign || !profile || profile.isBlocked) return false
    // A API também recusa: numa limpeza cancelada não há nada para registar.
    if (campaign.editStatus === "cancelada") return false
    if (profileIsAdmin(profile) || campaign.organizer?.id === profile.id) return true
    // Para voluntários, é a API que diz se já começou, se ainda não terminou e se a inscrição está confirmada.
    return Boolean(campaign.links?.recordWaste)
}
