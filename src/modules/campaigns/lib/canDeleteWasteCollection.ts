import type { CampaignDetails } from "@/modules/campaigns/types/details"
import type { SettingsProfile } from "@/modules/settings/types/profile"

// Eliminar uma recolha: só quem gere a campanha. O registo soma os pesos de várias pessoas.
export function canDeleteWasteCollection(
    campaign: CampaignDetails | null,
    profile: SettingsProfile | null,
): boolean {
    if (!campaign || !profile || profile.isBlocked) return false
    return Boolean(profile.isAdmin) || campaign.organizer?.id === profile.id
}
