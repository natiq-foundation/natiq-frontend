import { useState } from "react"
import { Material } from "@yakad/symbols"
import { Button } from "@yakad/ui/client"
import { useTheme } from "@yakad/ui/client"
import { Column, Row } from "@yakad/ui"
import { useSettings } from "@/context/settingsContext"
import { resetPWA } from "@/lib/resetPWA"
import { nextThemeMode } from "@/lib/theme"
import { useTranslation } from "react-i18next"
import type { LangCodeType } from "@yakad/lib"

const languages: { code: LangCodeType; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "fa", label: "فارسی" },
  { code: "az", label: "Azərbaycan" },
]

export function SettingsDropdown() {
  const { t } = useTranslation()
  const { setTheme } = useTheme()
  const [showLangMenu, setShowLangMenu] = useState(false)
  const [settings, setSettings] = useSettings()

  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches
  const isDark =
    settings.themeMode === "dark" ||
    (settings.themeMode === "system" && systemDark)

  const changeLanguage = (code: LangCodeType) => {
    setSettings({
      ...settings,
      language: code,
    })
    setShowLangMenu(false)
  }

  const handleTheme = () => {
    const next = nextThemeMode(settings)
    setSettings({ ...settings, themeMode: next })
    setTheme(next)
  }

  const themeIcon = isDark ? "light_mode" : "dark_mode"
  const label = isDark ? t("common.lightMode") : t("common.darkMode")

  if (showLangMenu) {
    return (
      <Column gap="small">
        <Button variant="text" onClick={() => setShowLangMenu(false)}>
          <Row align="center" gap="small">
            <Material icon="arrow_back" />
            {t("common.back")}
          </Row>
        </Button>
        {languages.map((language) => (
          <Button
            key={language.code}
            variant={settings.language === language.code ? "filled" : "text"}
            onClick={() => changeLanguage(language.code)}
          >
            {language.label}
          </Button>
        ))}
      </Column>
    )
  }

  return (
    <Column gap="small">
      <Button variant="text" onClick={() => void resetPWA()}>
        <Row align="center" gap="small">
          <Material icon="restart_alt" />
          {t("common.resetApp")}
        </Row>
      </Button>
      <Button variant="text" onClick={() => setShowLangMenu(true)}>
        <Row align="center" gap="small">
          <Material icon="language" />
          {t("common.language")}
        </Row>
      </Button>
      <Button variant="text" onClick={handleTheme}>
        <Row align="center" gap="small">
          <Material icon={themeIcon} />
          {label}
        </Row>
      </Button>
    </Column>
  )
}
