import WeatherDashboard from '@/components/WeatherDashboard'

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
            NeretvaLive
          </h1>
          <p className="text-lg text-slate-400">
            Real-time weather for Croatia&apos;s Neretva River Delta
          </p>
        </header>
        <WeatherDashboard />
      </div>
    </main>
  )
}

