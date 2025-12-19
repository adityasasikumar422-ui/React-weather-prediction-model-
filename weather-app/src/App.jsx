import { useState, useEffect } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(false);

  const API_KEY = "YOUR_API_KEY_HERE";

  const fetchWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);
      localStorage.setItem("lastCity", city);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedCity = localStorage.getItem("lastCity");
    if (savedCity) setCity(savedCity);
  }, []);

  const theme = dark ? styles.dark : styles.light;

  return (
    <div style={{ ...styles.page, ...theme.page }}>
      {/* HEADER */}
      <header style={styles.header}>
        <h1>🌦 Weather Dashboard</h1>
        <button style={styles.toggle} onClick={() => setDark(!dark)}>
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      {/* SEARCH */}
      <div style={styles.searchBar}>
        <input
          style={styles.input}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
          placeholder="Search city..."
        />
        <button style={styles.button} onClick={fetchWeather}>
          Search
        </button>
      </div>

      {loading && <p style={styles.center}>Loading...</p>}
      {error && <p style={{ ...styles.center, color: "red" }}>{error}</p>}

      {/* MAIN WEATHER DISPLAY */}
      {weather && (
        <div style={styles.dashboard}>
          {/* LEFT: MAIN INFO */}
          <div style={styles.mainCard}>
            <h2>{weather.name}</h2>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
              alt="icon"
            />
            <h1 style={styles.temp}>{Math.round(weather.main.temp)}°C</h1>
            <p style={styles.desc}>{weather.weather[0].description}</p>
          </div>

          {/* RIGHT: DETAILS */}
          <div style={styles.sideCards}>
            <div style={styles.infoCard}>
              💧 Humidity
              <h3>{weather.main.humidity}%</h3>
            </div>
            <div style={styles.infoCard}>
              🌬 Wind
              <h3>{weather.wind.speed} m/s</h3>
            </div>
            <div style={styles.infoCard}>
              🌡 Feels Like
              <h3>{weather.main.feels_like}°C</h3>
            </div>
            <div style={styles.infoCard}>
              📈 Pressure
              <h3>{weather.main.pressure} hPa</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    padding: 20,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  toggle: {
    padding: "8px 14px",
    borderRadius: 20,
    border: "none",
    cursor: "pointer",
  },
  searchBar: {
    display: "flex",
    gap: 10,
    maxWidth: 500,
    marginBottom: 30,
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    borderRadius: 8,
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px 20px",
    borderRadius: 8,
    border: "none",
    background: "#4f46e5",
    color: "white",
    fontSize: 16,
    cursor: "pointer",
  },
  center: {
    textAlign: "center",
  },
  dashboard: {
    display: "grid",
    gridTemplateColumns: "2fr 3fr",
    gap: 30,
    alignItems: "center",
  },
  mainCard: {
    background: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 30,
    textAlign: "center",
  },
  temp: {
    fontSize: 64,
    margin: "10px 0",
  },
  desc: {
    textTransform: "capitalize",
  },
  sideCards: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 20,
  },
  infoCard: {
    background: "rgba(255,255,255,0.2)",
    padding: 20,
    borderRadius: 16,
    textAlign: "center",
    fontSize: 18,
  },
  light: {
    page: {
      background: "linear-gradient(to right, #74ebd5, #ACB6E5)",
      color: "#000",
    },
  },
  dark: {
    page: {
      background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
      color: "#fff",
    },
  },
};


// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
