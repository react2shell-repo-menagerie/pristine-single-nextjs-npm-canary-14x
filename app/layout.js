import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test App (14.x Canary - Special Case)',
  description: 'Test application for 14.3.0-canary.77+ vulnerability',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
