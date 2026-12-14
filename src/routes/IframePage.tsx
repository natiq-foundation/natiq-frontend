import { useSearchParams } from "react-router-dom"

export default function IframePage() {
  const [params] = useSearchParams()
  const src = params.get("src")

  return (
    <iframe
      title="Embedded Natiq application"
      src={src || ""}
      style={{ display: "block", width: "100%", height: "100dvh", border: 0 }}
    />
  )
}
