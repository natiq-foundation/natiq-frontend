import { useEffect, useRef, useState } from "react"
import { useSnackbar } from "@yakad/ui/client"
import { getEnvUrlList } from "@/lib/env"

type Status = "online" | "offline" | "connecting" | "disconnected"

type Props = {
  onVisibleChange?: (visible: boolean) => void
}

const labels: Record<Status, string> = {
  offline: "You're offline",
  disconnected: "Can't Connect to Server",
  connecting: "Connecting…",
  online: "Online",
}

export default function OnlineStatus({ onVisibleChange }: Props) {
  const [status, setStatus] = useState<Status>("connecting")
  const [visible, setVisible] = useState(false)
  const firstCheck = useRef(true)
  const { enqueueSnackbar, clearSnackbars } = useSnackbar()

  useEffect(() => {
    onVisibleChange?.(visible)
  }, [visible, onVisibleChange])

  useEffect(() => {
    if (!visible) return
    clearSnackbars()
    enqueueSnackbar({
      message: labels[status],
      variant: status === "online" ? "success" : status === "offline" ? "error" : status === "disconnected" ? "warning" : "standard",
      duration: status === "online" ? 1500 : 0,
    })
  }, [clearSnackbars, enqueueSnackbar, status, visible])

  useEffect(() => {
    const apiUrls = getEnvUrlList("VITE_API_URLS")

    async function checkConnection(showConnecting = true) {
      if (showConnecting) {
        setStatus("connecting")
        setVisible(true)
      }

      if (!navigator.onLine) {
        setStatus("offline")
        setVisible(true)
        return
      }

      for (const url of apiUrls) {
        const controller = new AbortController()
        const timeout = window.setTimeout(() => controller.abort(), 3000)

        try {
          await fetch(`${url}?v=${Date.now()}`, {
            method: "HEAD",
            mode: "no-cors",
            signal: controller.signal,
          })
          window.clearTimeout(timeout)
          setStatus("online")
          window.setTimeout(() => setVisible(false), 1500)
          return
        } catch {
          window.clearTimeout(timeout)
        }
      }

      setStatus("disconnected")
      setVisible(true)
    }

    const timer = window.setTimeout(() => {
      void checkConnection(!firstCheck.current)
      firstCheck.current = false
    }, 0)

    const goOffline = () => {
      setStatus("offline")
      setVisible(true)
    }

    const goOnline = () => {
      void checkConnection()
    }

    window.addEventListener("offline", goOffline)
    window.addEventListener("online", goOnline)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("offline", goOffline)
      window.removeEventListener("online", goOnline)
    }
  }, [])

  return null
}
