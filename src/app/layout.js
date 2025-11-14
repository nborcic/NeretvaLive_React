import './globals.css'

export const metadata = {
  title: 'NeretvaLive - Real-time Weather',
  description: "Real-time weather for Croatia's Neretva River Delta",
  keywords: ['weather', 'Neretva', 'Croatia', 'forecast', 'real-time'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

