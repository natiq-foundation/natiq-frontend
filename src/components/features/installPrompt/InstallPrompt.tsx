import { useBeforeInstallPrompt } from "@/hooks/useBeforeInstallPrompt"
import { isPWA, isAndroid, isIOS, pwaInstallPopupEnabled } from "@/lib/isPWA"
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

export default function InstallPrompt() {
  const { canInstall, triggerInstall } = useBeforeInstallPrompt()
  const [settings, setSettings] = useSettings()
  const seen = settings.pwaInstallPopup.seen

  const showAndroidCard =
    !seen &&
    canInstall &&
    isAndroid() &&
    !isPWA() &&
    !isIOS() &&
    pwaInstallPopupEnabled()

  const dismiss = () => {
    setSettings({
      ...settings,
      pwaInstallPopup: {
        seen: true,
      },
    })
  }

  const onInstall = async () => {
    const result = await triggerInstall()
    if (result.started) dismiss()
  }

  return (
    <Dialog
      open={showAndroidCard}
      onOpenChange={(open) => {
        if (!open) dismiss()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Install the App</DialogTitle>
          <DialogDescription>
            For a faster, full-screen experience, install the app on your device.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="text" onClick={dismiss}>
            Later
          </Button>
          <Button onClick={() => void onInstall()}>Install</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
