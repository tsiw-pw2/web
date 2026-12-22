const MESSAGES: Record<string, string> = {
    campaign_full: "Esta campanha já não tem vagas.",
    campaign_started: "Esta campanha já começou.",
}

// Motivo da campanha (e não do perfil) que impede a inscrição, pronto a mostrar.
export function enrollmentBlockMessage(reason: string | null | undefined): string | null {
    return MESSAGES[reason ?? ""] ?? null
}
