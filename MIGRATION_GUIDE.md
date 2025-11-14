# Svelte to React Migration Guide

This document explains how the original SvelteKit project was converted to Next.js with React.

## Framework Migration

### SvelteKit → Next.js

| Feature | Svelte/SvelteKit | Next.js/React |
|---------|------------------|---------------|
| **Routing** | File-based in `src/routes` | File-based in `src/app` |
| **Data Loading** | `+page.server.js` load functions | API Routes + client fetch |
| **Components** | `.svelte` files | `.js` files with JSX |
| **State** | Svelte stores, `$:` reactivity | `useState`, `useEffect` hooks |
| **Styling** | `<style>` tags, Tailwind | Tailwind v4, CSS modules |
| **Config** | `svelte.config.js` | `next.config.js` |

## Code Comparison Examples

### 1. Component Structure

**Svelte Component:**
```svelte
<script>
  export let data
  let count = 0
  
  $: doubled = count * 2
</script>

<div>
  <h1>{data.title}</h1>
  <p>Count: {count}</p>
  <p>Doubled: {doubled}</p>
  <button on:click={() => count++}>Increment</button>
</div>

<style>
  h1 { color: blue; }
</style>
```

**React Component (Equivalent):**
```javascript
import { useState, useMemo } from 'react'

export default function Component({ data }) {
  const [count, setCount] = useState(0)
  
  const doubled = useMemo(() => count * 2, [count])
  
  return (
    <div>
      <h1 className="text-blue-600">{data.title}</h1>
      <p>Count: {count}</p>
      <p>Doubled: {doubled}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}
```

### 2. Data Fetching

**Svelte (Server Load):**
```javascript
// +page.server.js
export async function load({ fetch }) {
  const response = await fetch('https://api.example.com/data')
  const data = await response.json()
  
  return { data }
}
```

**React (API Route + Client Fetch):**
```javascript
// app/api/data/route.js
export async function GET() {
  const response = await fetch('https://api.example.com/data')
  const data = await response.json()
  return NextResponse.json(data)
}

// Component
'use client'
import { useState, useEffect } from 'react'

export default function Component() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData)
  }, [])
  
  return <div>{data && <pre>{JSON.stringify(data)}</pre>}</div>
}
```

### 3. Reactivity

**Svelte (Reactive Statements):**
```svelte
<script>
  let temperature = 20
  
  $: isCold = temperature < 15
  $: isHot = temperature > 25
  $: status = isCold ? 'Cold' : isHot ? 'Hot' : 'Comfortable'
</script>

<p>{status}</p>
```

**React (Computed Values):**
```javascript
export default function Component() {
  const [temperature, setTemperature] = useState(20)
  
  const isCold = temperature < 15
  const isHot = temperature > 25
  const status = isCold ? 'Cold' : isHot ? 'Hot' : 'Comfortable'
  
  return <p>{status}</p>
}
```

### 4. Event Handling

**Svelte:**
```svelte
<button on:click={handleClick}>
  Click me
</button>

<input on:input={handleInput} bind:value={text} />
```

**React:**
```javascript
<button onClick={handleClick}>
  Click me
</button>

<input 
  onChange={handleInput} 
  value={text}
  onInput={(e) => setText(e.target.value)}
/>
```

### 5. Conditional Rendering

**Svelte:**
```svelte
{#if loading}
  <p>Loading...</p>
{:else if error}
  <p>Error: {error}</p>
{:else}
  <p>Data: {data}</p>
{/if}
```

**React:**
```javascript
{loading ? (
  <p>Loading...</p>
) : error ? (
  <p>Error: {error}</p>
) : (
  <p>Data: {data}</p>
)}
```

### 6. Lists and Iteration

**Svelte:**
```svelte
{#each items as item (item.id)}
  <div>{item.name}</div>
{/each}
```

**React:**
```javascript
{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}
```

## Specific NeretvaLive Migrations

### Weather Data Loading

**Original Svelte:**
```javascript
// src/routes/+page.server.js
export async function load({ fetch }) {
  const response = await fetch(MET_NORWAY_API, {
    headers: { 'User-Agent': 'NeretvaLive/1.0' }
  })
  return { weather: await response.json() }
}
```

**New Next.js:**
```javascript
// src/app/api/weather/route.js
export async function GET() {
  const response = await fetch(MET_NORWAY_API, {
    headers: { 'User-Agent': 'NeretvaLive/1.0' },
    next: { revalidate: 1800 }
  })
  return NextResponse.json(await response.json())
}

// Client component
const [weatherData, setWeatherData] = useState(null)
useEffect(() => {
  fetch('/api/weather')
    .then(res => res.json())
    .then(setWeatherData)
}, [])
```

### Component Props

**Svelte:**
```svelte
<script>
  export let temperature
  export let humidity
</script>

<div>
  <p>Temp: {temperature}°C</p>
  <p>Humidity: {humidity}%</p>
</div>
```

**React:**
```javascript
export default function WeatherDetails({ temperature, humidity }) {
  return (
    <div>
      <p>Temp: {temperature}°C</p>
      <p>Humidity: {humidity}%</p>
    </div>
  )
}
```

## State Management Patterns

### Svelte Stores → React Context (if needed)

**Svelte Store:**
```javascript
// stores.js
import { writable } from 'svelte/store'
export const weatherStore = writable(null)

// Component
import { weatherStore } from './stores'
$: weather = $weatherStore
```

**React Context (if complex state needed):**
```javascript
// WeatherContext.js
import { createContext, useContext, useState } from 'react'

const WeatherContext = createContext()

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState(null)
  return (
    <WeatherContext.Provider value={{ weather, setWeather }}>
      {children}
    </WeatherContext.Provider>
  )
}

export const useWeather = () => useContext(WeatherContext)

// Component
const { weather, setWeather } = useWeather()
```

## Styling Migration

### Svelte Component Styles → Tailwind

**Svelte:**
```svelte
<div class="card">
  <h2>Title</h2>
</div>

<style>
  .card {
    background: #1e293b;
    border-radius: 1rem;
    padding: 2rem;
  }
  h2 {
    color: #0ea5e9;
  }
</style>
```

**React with Tailwind:**
```javascript
<div className="bg-slate-800 rounded-2xl p-8">
  <h2 className="text-sky-400">Title</h2>
</div>
```

## Key Differences to Remember

### 1. Client vs Server Components
- **Svelte**: Everything runs on server by default, hydrates on client
- **React (Next.js)**: Need `'use client'` directive for interactive components

### 2. State Updates
- **Svelte**: Direct mutation (`count++`, `items.push()`)
- **React**: Immutable updates (`setCount(count + 1)`, `setItems([...items, newItem])`)

### 3. Lifecycle
- **Svelte**: `onMount`, `onDestroy`
- **React**: `useEffect` with cleanup functions

### 4. Two-way Binding
- **Svelte**: `bind:value={text}`
- **React**: `value={text} onChange={(e) => setText(e.target.value)}`

### 5. Computed Values
- **Svelte**: `$: doubled = count * 2`
- **React**: `const doubled = count * 2` (or `useMemo` for expensive calculations)

## Benefits of React/Next.js

✅ **Larger Ecosystem**: More libraries and resources  
✅ **Job Market**: More positions available  
✅ **Community**: Massive community support  
✅ **Tooling**: Extensive devtools and IDE support  
✅ **Flexibility**: More control over rendering  

## Benefits of Svelte (Original)

✅ **Less Boilerplate**: More concise code  
✅ **True Reactivity**: No virtual DOM  
✅ **Smaller Bundles**: Compiled output is smaller  
✅ **Easier Learning Curve**: More intuitive for beginners  

## When to Use Each

### Choose React/Next.js when:
- Building large enterprise applications
- Need extensive third-party integrations
- Team has React experience
- Job market considerations

### Choose Svelte/SvelteKit when:
- Building smaller, performant apps
- Prefer simpler, more elegant code
- Bundle size is critical
- Team is willing to learn new paradigm

## Conclusion

Both frameworks are excellent choices. This migration demonstrates that:
- The same functionality can be achieved in both
- React requires more boilerplate but offers more control
- Svelte is more concise but has a smaller ecosystem
- Next.js and SvelteKit offer similar capabilities

Choose based on your project needs, team expertise, and ecosystem requirements.

