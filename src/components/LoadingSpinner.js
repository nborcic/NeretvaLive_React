export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-sky-200 rounded-full opacity-20"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-sky-500 rounded-full animate-spin border-t-transparent"></div>
      </div>
      <p className="text-slate-400 text-lg">Loading weather data...</p>
    </div>
  )
}

