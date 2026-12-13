import { useTranslation } from "react-i18next"
import { Card } from "@yakad/ui/client"
import { Column, Container, Grid, GridItem, Typography } from "@yakad/ui"
import QuranIcon from "@/assets/icons/QuranIcon"
import ShareIcon from "@/assets/icons/ShareIcon"

export default function AppsSection() {
  const { t } = useTranslation()

  const sections = [
    {
      title: t("apps.quranTitle"),
      text1: t("apps.quranText1"),
      text2: t("apps.quranText2"),
      icon: <QuranIcon />,
    },
    {
      title: t("apps.shareTitle"),
      text1: t("apps.shareText1"),
      text2: t("apps.shareText2"),
      icon: <ShareIcon />,
    },
  ]

  return (
    <Container maxWidth="76rem" paddingInline="large" paddingBlock="extra-extra-large">
      <Column gap="extra-extra-large">
        {sections.map((section, index) => {
          const copy = (
            <GridItem span={1}>
              <Column gap="small" justify="center">
                <Typography variant="h2">{section.title}</Typography>
                <Typography color="secondary">{section.text1}</Typography>
                <Typography color="secondary">{section.text2}</Typography>
              </Column>
            </GridItem>
          )
          const art = (
            <GridItem span={1}>
              <Column align="center" justify="center">
                <Typography as="span" color="primary">
                  {section.icon}
                </Typography>
              </Column>
            </GridItem>
          )

          return (
            <Card key={section.title} variant="filled" padding="large">
              <Grid
                columns={{ compact: 1, medium: 1, expanded: 2, large: 2, extraLarge: 2 }}
                gap="large"
              >
                {index % 2 === 1 ? (
                  <>
                    {art}
                    {copy}
                  </>
                ) : (
                  <>
                    {copy}
                    {art}
                  </>
                )}
              </Grid>
            </Card>
          )
        })}
      </Column>
    </Container>
  )
}
