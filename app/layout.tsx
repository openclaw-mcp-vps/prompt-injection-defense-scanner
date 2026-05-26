import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Injection Defense Scanner',
  description: 'Scan prompts for injection vulnerabilities before deployment. Security scores, attack simulations, and hardening recommendations for AI products.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="279dcc32-9684-48d4-b95d-a8b7ef29016d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
