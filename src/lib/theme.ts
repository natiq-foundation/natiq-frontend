import type { Settings } from "@/context/settingsContext"

export function nextThemeMode(settings: Settings): "light" | "dark" {
    if (settings.themeMode === "system") {
        const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
        return isDark ? "light" : "dark"
    }

    return settings.themeMode === "dark" ? "light" : "dark"
}
