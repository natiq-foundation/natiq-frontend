import { openApp } from "@/lib/appLink"
import VerseTicker from "./RandomVerse"
import logoUrl from "@/assets/icons/logoicon.svg"
import { useTranslation } from "react-i18next"
import { Button, Card } from "@yakad/ui/client"
import { Column, Container, Grid, GridItem, Image, Row, Typography } from "@yakad/ui"

export function IntroSection() {
  const { t } = useTranslation()

  return (
    <Container maxWidth="76rem" paddingInline="large" paddingBlock="extra-extra-large">
      <Card variant="elevated" padding="extra-large">
        <Grid
          columns={{ compact: 1, medium: 1, expanded: 2, large: 2, extraLarge: 2 }}
          gap="extra-extra-large"
        >
          <GridItem span={1}>
            <Column align="center" justify="center">
              <Image src={logoUrl} alt="Natiq" width={220} height={220} shape="circular" fit="contain" />
            </Column>
          </GridItem>
          <GridItem span={1}>
            <Column align="center" justify="center" gap="large">
              <Column align="center" gap="small">
                <Row align="center" justify="center" wrap gap="small">
                  <Typography variant="h1" align="center">
                    الْقُرآنُ
                  </Typography>
                  <Typography variant="h1" as="span" align="center" color="primary">
                    النّاطِق
                  </Typography>
                </Row>
                <Typography variant="title-large" color="secondary">
                  Natiq Quran
                </Typography>
              </Column>
              <VerseTicker />
              <Button onClick={() => openApp("quran")}>{t("intro.openApp")}</Button>
            </Column>
          </GridItem>
        </Grid>
      </Card>
    </Container>
  )
}
