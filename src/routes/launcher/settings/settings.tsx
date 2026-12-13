import { useTranslation } from "react-i18next"
import { SettingsDropdown } from "@/routes/intro/SettingsDropdown"
import { SettingsLink } from "../SettingsLink"
import { Card } from "@yakad/ui/client"
import { Column, Container, Typography } from "@yakad/ui"

export default function Settings() {
  const { t } = useTranslation()

  return (
    <Container maxWidth="40rem" paddingInline="large" paddingBlock="page">
      <Column gap="extra-large">
        <Column gap="medium">
          <Typography variant="h2">{t("launcher.settings")}</Typography>
          <Card variant="filled" padding="large">
            <SettingsDropdown />
          </Card>
        </Column>

        <Column gap="medium">
          <Typography variant="h2">{t("launcher.links")}</Typography>
          <Card variant="filled" padding="large">
            <Column gap="small">
              <SettingsLink label={t("launcher.developer")} href={import.meta.env.VITE_APP_DEV ?? ""} />
              <SettingsLink label={t("launcher.sponsor")} href={import.meta.env.VITE_APP_SPONSOR ?? ""} />
              <SettingsLink label={t("launcher.blog")} href={import.meta.env.VITE_APP_BLOG ?? ""} />
            </Column>
          </Card>
        </Column>
      </Column>
    </Container>
  )
}
