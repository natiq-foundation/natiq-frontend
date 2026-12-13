import { isIOS, isPWA, isSafari, pwaInstallPopupEnabled } from "@/lib/isPWA"
import { useSettings } from "@/context/settingsContext"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@yakad/ui/client"
import { Typography } from "@yakad/ui"

export default function IOSGuide() {
  const [settings, setSettings] = useSettings()
  const seen = settings.pwaInstallPopup.seen

  const shouldShow =
    !seen &&
    isIOS() &&
    isSafari() &&
    !isPWA() &&
    pwaInstallPopupEnabled()

  const dismiss = () => {
    setSettings((prev) => ({
      ...prev,
      pwaInstallPopup: {
        ...prev.pwaInstallPopup,
        seen: true,
      },
    }))
  }

  return (
    <Dialog
      open={shouldShow}
      onOpenChange={(open) => {
        if (!open) dismiss()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Install the app</DialogTitle>
          <DialogDescription>
            To install on iPhone/iPad, in Safari tap the Share button and choose Add to Home Screen.
          </DialogDescription>
        </DialogHeader>
        <Typography variant="body-large">Share → Add to Home Screen</Typography>
        <DialogFooter>
          <Button onClick={dismiss}>Got it</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
