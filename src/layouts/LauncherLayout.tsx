import { Outlet, useLocation, useNavigate } from "react-router-dom"
import { useEffect, type MouseEvent } from "react"
import { useTranslation } from "react-i18next"
import { useSettings } from "@/context/settingsContext"
import { Material } from "@yakad/symbols"
import { PageShell } from "@yakad/ui"
import {
  NavigationBar,
  NavigationBarItem,
  NavigationBarList,
  NavigationRail,
  NavigationSuite,
} from "@yakad/ui/client"

export default function LauncherLayout() {
  const { t } = useTranslation()
  const [settings, setSettings] = useSettings()
  const pwaState = settings.pwaInstallPopup
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)

    if (params.get("src") === "pwa_install" && !pwaState.seen) {
      setSettings((prev) => ({
        ...prev,
        pwaInstallPopup: {
          ...prev.pwaInstallPopup,
          seen: true,
        },
      }))
    }
  }, [pwaState.seen, setSettings])

  const destinations = [
    { to: "/launcher/apps", label: t("launcher.apps"), icon: "apps" as const },
    { to: "/launcher/settings", label: t("launcher.settings"), icon: "settings" as const },
  ]

  const renderDestinations = () =>
    destinations.map((item) => (
      <NavigationBarItem
        key={item.to}
        href={item.to}
        icon={<Material icon={item.icon} />}
        label={item.label}
        active={location.pathname.startsWith(item.to)}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          event.preventDefault()
          navigate(item.to)
        }}
      />
    ))

  return (
    <PageShell
      navigation={
        <NavigationSuite
          bar={
            <NavigationBar aria-label={t("launcher.apps")}>
              <NavigationBarList>{renderDestinations()}</NavigationBarList>
            </NavigationBar>
          }
          rail={
            <NavigationRail label={t("launcher.apps")} size="compact">
              {renderDestinations()}
            </NavigationRail>
          }
        />
      }
    >
      <Outlet />
    </PageShell>
  )
}
