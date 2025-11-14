export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 bg-slate-800 rounded-2xl p-8 border border-red-900/50">
      <div className="text-6xl mb-4">⚠️</div>
      <h3 className="text-2xl font-semibold text-red-400">Error Loading Weather Data</h3>
      <p className="text-slate-300 text-center max-w-md">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-medium transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  )
}

