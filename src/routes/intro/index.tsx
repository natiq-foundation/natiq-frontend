import { PageShell } from "@yakad/ui"
import { AppBar } from "./AppBar"
import { IntroSection } from "./IntroSection"
import AppsSection from "@/routes/intro/AppsSection"
import Footer from "./Footer"

export default function IntroPage() {
  return (
    <PageShell header={<AppBar />} footer={<Footer />}>
      <IntroSection />
      <AppsSection />
    </PageShell>
  )
}
