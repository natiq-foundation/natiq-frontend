import { useEffect, useState } from "react"
import { Material } from "@yakad/symbols"
import {
  AppBar as YakadAppBar,
  IconButton,
  NavigationDrawer,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@yakad/ui/client"
import { List, ListItem } from "@yakad/ui"
import { useTranslation } from "react-i18next"
import { openApp } from "@/lib/appLink"
import AppsMenu from "@/components/modules/apps/AppsMenu"
import { SettingsDropdown } from "./SettingsDropdown"
import OnlineStatus from "@/components/modules/status/OnlineStatus"

type Props = {
  hideApps?: boolean
}

type AppSubdomain = "blog" | "sponsor" | "dev"

export function AppBar({ hideApps }: Props) {
  const { t } = useTranslation()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [appsOpen, setAppsOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    const closeOnScroll = () => {
      setAppsOpen(false)
      setSettingsOpen(false)
    }

    window.addEventListener("scroll", closeOnScroll)
    return () => window.removeEventListener("scroll", closeOnScroll)
  }, [])

  const drawerItems: { icon: "newspaper" | "favorite" | "construction"; label: string; subdomain: AppSubdomain; filled?: boolean }[] = [
    { icon: "newspaper", label: t("drawer.blog"), subdomain: "blog" },
    { icon: "favorite", label: t("drawer.sponsor"), subdomain: "sponsor", filled: true },
    { icon: "construction", label: t("drawer.devTools"), subdomain: "dev" },
  ]

  return (
    <>
      <OnlineStatus />
      <YakadAppBar
        variant="small"
        trackScroll
        headline={t("appBar.title")}
        leading={
          <IconButton
            aria-label={t("drawer.menu")}
            onClick={() => {
              setDrawerOpen(true)
              setAppsOpen(false)
              setSettingsOpen(false)
            }}
          >
            <Material icon="menu" />
          </IconButton>
        }
        actions={
          <>
            {!hideApps && (
              <Popover open={appsOpen} onOpenChange={setAppsOpen}>
                <PopoverTrigger asChild>
                  <IconButton aria-label={t("launcher.apps")}>
                    <Material icon="apps" filled={appsOpen} type="round" weight={500} opticalSize={24} />
                  </IconButton>
                </PopoverTrigger>
                <PopoverContent style={{ width: "min(26rem, calc(100vw - 2rem))" }}>
                  <AppsMenu />
                </PopoverContent>
              </Popover>
            )}

            <Popover open={settingsOpen} onOpenChange={setSettingsOpen}>
              <PopoverTrigger asChild>
                <IconButton aria-label={t("launcher.settings")}>
                  <Material icon="settings" filled={settingsOpen} type="round" weight={500} opticalSize={24} />
                </IconButton>
              </PopoverTrigger>
              <PopoverContent>
                <SettingsDropdown />
              </PopoverContent>
            </Popover>
          </>
        }
      />

      <NavigationDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={t("drawer.menu")}
        description={t("appBar.title")}
        side="start"
        size="compact"
      >
        <List label={t("drawer.menu")}>
          {drawerItems.map((item) => (
            <ListItem
              key={item.subdomain}
              headline={item.label}
              leading={<Material icon={item.icon} filled={item.filled} type="round" />}
              interactive
              onClick={() => openApp(item.subdomain)}
            />
          ))}
        </List>
      </NavigationDrawer>
    </>
  )
}
