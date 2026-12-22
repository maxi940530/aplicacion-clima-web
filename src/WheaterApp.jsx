import { useState } from "react"

const API_URL = "https://api.openweathermap.org/data/2.5/weather"
const API_KEY = "4fde83df68827f76c676ffc88cb9d5cd"

export const WheaterApp = () => {
  const [ciudad, setCiudad] = useState("")
  const [clima, setClima] = useState(null)
  const [error, setError] = useState(null)

  const handleCambioCiudad = (e) => {
    setCiudad(e.target.value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const query = ciudad.trim()
    if (!query) return

    setError(null)
    try {
      const resp = await fetch(
        `${API_URL}?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric&lang=es`
      )
      const data = await resp.json()

      if (!resp.ok) {
        setClima(null)
        setError(data.message || "No se pudo encontrar la ciudad")
        return
      }

      setClima(data)
    } catch (err) {
      setClima(null)
      setError("Error de red al consultar OpenWeatherMap")
      console.error(err)
    }
  }

  return (
    <div className="container">
      <h1>Aplicación del Clima</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={ciudad}
          onChange={handleCambioCiudad}
          placeholder="Ingresá una ciudad"
        />
        <button type="submit">Buscar</button>
      </form>

      {error && <p>{error}</p>}

      {clima?.main && (
        <div>
          <h2>
            {clima.name}, {clima.sys?.country}
          </h2>
          <img
            src={`https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png`}
            alt={clima.weather[0].description}
          />
          <p>{Math.round(clima.main.temp)} °C</p>
          <p>{clima.weather?.[0]?.description}</p>
        </div>
      )}
    </div>
  )
}