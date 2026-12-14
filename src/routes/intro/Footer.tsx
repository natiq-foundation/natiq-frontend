import { Button } from "@yakad/ui/client"
import { Footer as YakadFooter, Link, Row } from "@yakad/ui"
import { openApp } from "@/lib/appLink"
import { links } from "@/links"
import { useTranslation } from "react-i18next"

export default function AppFooter() {
  const { t } = useTranslation()

  return (
    <YakadFooter
      paddingInline="large"
      paddingBlock="large"
      contentMaxWidth="76rem"
      wrap
      gap="large"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}
    >
      <Row align="center" justify="between" wrap gap="large">
        <Button asChild variant="text">
          <Link href={links.privacyPolicy} target="_blank" rel="noreferrer">
            {t("footer.privacyPolicy")}
          </Link>
        </Button>
        <Row align="center" gap="small" wrap>
          <Button variant="text" onClick={() => openApp("dev")}>
            {t("footer.devTools")}
          </Button>
          <Button variant="text" onClick={() => openApp("sponsor")}>
            {t("footer.sponsor")}
          </Button>
          <Button variant="text" onClick={() => openApp("blog")}>
            {t("footer.blog")}
          </Button>
        </Row>
      </Row>
    </YakadFooter>
  )
}
