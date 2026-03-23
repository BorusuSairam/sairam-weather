import React, { useState } from "react";

let Weather = () => {
  const weatherVideos = {
    Thunderstorm: "https://i.pinimg.com/originals/99/3f/fd/993ffdb32512869802c79cf3627828ff.gif",
    Drizzle: "https://static1.squarespace.com/static/50d88459e4b0395512902c41/t/5760ae1940261d1b7dfc3e5a/1465953822043/?format=1500w",
    Rain: "https://cdn.pixabay.com/animation/2023/02/15/02/20/02-20-04-915_512.gif",
    Snow: "https://i.pinimg.com/originals/86/1c/9b/861c9b6767cc7a06c790c4fd16661c92.gif",
    Mist: "https://i.pinimg.com/originals/9c/19/c9/9c19c9c0b0cd6e4aff64d6137d607158.gif",
    Smoke: "https://giffiles.alphacoders.com/195/19504.gif",
    Haze: "https://i.pinimg.com/originals/a2/75/0e/a2750ea85f34b50b9cb30d870b720b97.gif",
    Dust: "https://cloudfront-us-east-1.images.arcpublishing.com/sltrib/CJGEM7XLZVBGNBZPVW5A2ZXUOE.gif",
    Fog: "https://i.pinimg.com/originals/c5/f6/41/c5f6412cfe1ba5f23939f10592df799c.gif",
    Sand: "https://media1.giphy.com/media/BXPlMrO9cyYTK/200.gif",
    Clear: "https://i.pinimg.com/originals/c8/ba/30/c8ba30ee61944cc26dbde4022a0a4b72.gif",
    Clouds: "https://media4.giphy.com/media/G1T5M0qT6ZJlu/200_d.gif"
  };

  let [weatherdata, setWheatherData] = useState(null);
  let [error, setError] = useState(false);
  let [search, setSearch] = useState("");
  let [loading, setLoading] = useState(false);

  let api = {
    base: "https://api.openweathermap.org/data/2.5/weather",
    key: "9932e995163f605df382bd1f3044db1f" // ✅ unchanged
  };

  let getweather = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setError(false);

    try {
      let res = await fetch(
        `${api.base}?q=${search}&appid=${api.key}&units=metric`
      );

      let data = await res.json();
      console.log(data);

      if (data.cod === 404) {
        setError(true);
        setWheatherData(null);
      } else {
        setError(false);
        setWheatherData(data);
      }
    } catch (err) {
      setError(true);
      setWheatherData(null);
    }

    setLoading(false);
  };

  return (
    <div className="bodyweather">
      <div className="weather-container">
        <h1>Weather App</h1>

        <input
          type="text"
          placeholder="enter city"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getweather()}
        />

        <button onClick={getweather}>search</button>

        {/* 🔄 Loading */}
        {loading && <p>Loading...</p>}

        {/* ❌ Error */}
        {error && <p>City is not found ❌</p>}

        {/* ✅ Show data ONLY when available */}
        {weatherdata && !error && (
          <>
            <img
              className="bg-video"
              src={
                weatherVideos[weatherdata.weather[0].main] ||
                weatherVideos["Clear"]
              }
              alt="weather"
            />

            <p id="name">
              {weatherdata.name}, {weatherdata.sys.country}
              <br />
              {weatherdata.weather[0].main}
            </p>

            <p id="temp">
              Temperature :- {weatherdata.main.temp}°C
            </p>

            <p id="coord">
              long:-{weatherdata.coord.lon} <br />
              lat:-{weatherdata.coord.lat}
            </p>

            <p id="wind">
              wind speed :-{weatherdata.wind.speed}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Weather;
