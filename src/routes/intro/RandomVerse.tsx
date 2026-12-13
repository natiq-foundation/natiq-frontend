import { useEffect, useState } from "react"
import { Typography } from "@yakad/ui"

const verses = [
  "وَقُل رَّبِّ زِدْنِي عِلْمًا",
  "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
  "فَاذْكُرُونِي أَذْكُرْكُمْ",
  "وَاللَّهُ خَيْرُ الرَّازِقِينَ",
  "رَّبِّ اشْرَحْ لِي صَدْرِي",
]

export default function VerseTicker() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % verses.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <Typography variant="title-large" align="center" color="secondary">
      ✧ {verses[index]} ✧
    </Typography>
  )
}
