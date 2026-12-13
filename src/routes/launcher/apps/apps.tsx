import { useTranslation } from "react-i18next"
import AppsMenu from "@/components/modules/apps/AppsMenu"
import { Column, Container, Typography } from "@yakad/ui"

export default function Apps() {
  const { t } = useTranslation()

  return (
    <Container maxWidth="40rem" paddingInline="large" paddingBlock="page">
      <Column gap="large">
        <Typography variant="h1">{t("launcher.apps")}</Typography>
        <AppsMenu />
      </Column>
    </Container>
  )
}
