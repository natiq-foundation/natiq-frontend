import { useEffect } from "react"
import { SnackbarProvider, ThemeProvider, useTheme } from "@yakad/ui/client"
import { YakadThemeHead } from "@yakad/ui"
import Router from "./router"

import InstallPrompt from "@/components/features/installPrompt/InstallPrompt"
import IOSGuide from "@/routes/launcher/IOSGuide"

import { LanguageSync } from "@/components/features/languageSync/LanguageSync"
import { SettingsProvider, useSettings } from "./context/settingsContext"

function ThemeSync() {
  const [settings] = useSettings()
  const { setTheme } = useTheme()

  useEffect(() => {
    setTheme(settings.themeMode)
  }, [setTheme, settings.themeMode])

  return null
}

export default function App() {
  return (
    <SettingsProvider>
      <YakadThemeHead colorScheme="expressive" defaultTheme="system" />
      <ThemeProvider defaultTheme="system" colorScheme="expressive">
        <SnackbarProvider>
          <LanguageSync />
          <ThemeSync />
          <Router />
          <IOSGuide />
          <InstallPrompt />
        </SnackbarProvider>
      </ThemeProvider>
    </SettingsProvider>
  )
}
