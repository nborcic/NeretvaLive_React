import { NextResponse } from 'next/server'

// Neretva River Delta coordinates (Metković area)
const NERETVA_LAT = 43.0542
const NERETVA_LON = 17.6486

// MET Norway API endpoint
const MET_NORWAY_API = 'https://api.met.no/weatherapi/locationforecast/2.0/compact'

/**
 * Fetches weather data from MET Norway API
 * Following their terms of service with proper User-Agent and caching
 */
export async function GET() {
  try {
    const url = `${MET_NORWAY_API}?lat=${NERETVA_LAT}&lon=${NERETVA_LON}`
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'NeretvaLive/1.0 (https://github.com/nborcic/Neretva-Valley-Site)',
      },
      // Cache for 30 minutes as recommended by MET Norway
      next: { revalidate: 1800 }
    })

    if (!response.ok) {
      throw new Error(`MET Norway API error: ${response.status}`)
    }

    const data = await response.json()
    
    // Get cache control headers from MET Norway
    const cacheControl = response.headers.get('cache-control')
    const expires = response.headers.get('expires')
    
    // Return data with appropriate caching headers
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': cacheControl || 'public, max-age=1800',
        'Expires': expires || new Date(Date.now() + 1800000).toUTCString(),
      }
    })
  } catch (error) {
    console.error('Weather API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch weather data', message: error.message },
      { status: 500 }
    )
  }
}

