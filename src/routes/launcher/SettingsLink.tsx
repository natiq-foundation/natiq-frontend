import { Link, Row, Typography } from "@yakad/ui"

type LinkProps = {
  label: string
  href: string
}

export function SettingsLink({ label, href }: LinkProps) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer">
      <Row align="center" justify="between">
        <Typography variant="label-large">{label}</Typography>
      </Row>
    </Link>
  )
}
