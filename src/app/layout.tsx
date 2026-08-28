import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "Spaced Repetition Flashcards", description: "Reviewing material on the schedule at which you are about to forget it." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
