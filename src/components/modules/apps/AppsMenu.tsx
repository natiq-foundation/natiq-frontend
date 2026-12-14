import { openApp } from "@/lib/appLink"
import logoUrl from "@/assets/icons/logoicon.svg"
import { useTranslation } from "react-i18next"
import { Card } from "@yakad/ui/client"
import { Column, Grid, GridItem, Image, Row, Typography } from "@yakad/ui"

type AppSubdomain = Parameters<typeof openApp>[0]

type AppItem = {
  name?: string
  subdomain?: AppSubdomain
  description?: string
  featured?: boolean
}

export default function AppsMenu() {
  const { t } = useTranslation()

  const apps: AppItem[] = [
    {
      name: t("launcher.quran"),
      subdomain: "quran",
      description: t("launcher.quranDescription"),
      featured: true,
    },
    {},
    {},
    {},
    {},
  ]

  const featured = apps.find((app) => app.featured)
  const secondary = apps.filter((app) => !app.featured)

  return (
    <Column gap="medium">
      {featured && (
        <Card
          variant="elevated"
          interactive
          padding="large"
          onClick={() => featured.subdomain && openApp(featured.subdomain)}
        >
          <Row align="center" justify="between" gap="medium">
            <Column gap="micro">
              <Typography variant="title-medium">{featured.name}</Typography>
              {featured.description && (
                <Typography variant="body-small" color="secondary">
                  {featured.description}
                </Typography>
              )}
            </Column>
            <Image src={logoUrl} alt="" width={48} height={48} fit="contain" />
          </Row>
        </Card>
      )}

      <Grid columns={2} gap="small">
        {secondary.map((app, index) => {
          const isPlaceholder = !app.subdomain
          return (
            <GridItem key={index} span={1}>
              <Card
                variant="filled"
                interactive={!isPlaceholder}
                disabled={isPlaceholder}
                padding="medium"
                onClick={() => app.subdomain && openApp(app.subdomain)}
              >
                <Row align="center" justify="between" gap="small">
                  <Column gap="micro">
                    <Typography variant="label-large">
                      {isPlaceholder ? t("launcher.apps") : app.name}
                    </Typography>
                    <Typography variant="body-small" color="secondary">
                      {isPlaceholder ? t("launcher.comingSoon") : app.description}
                    </Typography>
                  </Column>
                  {isPlaceholder ? null : <Image src={logoUrl} alt="" width={28} height={28} fit="contain" />}
                </Row>
              </Card>
            </GridItem>
          )
        })}
      </Grid>
    </Column>
  )
}
