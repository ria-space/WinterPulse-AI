let weatherChart = null;

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 3500);
}

async function searchCity() {

    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        showToast("Please enter a city name.");
        return;
    }

    const button = document.getElementById("searchBtn");
    button.disabled = true;
    button.textContent = "Analysing...";

    try {

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) throw new Error("Location service unavailable.");

        const geoData = await geoResponse.json();

        if (!geoData.results || !geoData.results.length) {
            throw new Error("City not found. Try another location.");
        }

        const location = geoData.results[0];

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,visibility&hourly=temperature_2m&forecast_days=2&timezone=auto`;

        const airURL =
            `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.latitude}&longitude=${location.longitude}&current=us_aqi,pm2_5,pm10`;

        const [weatherResponse, airResponse] = await Promise.all([
            fetch(weatherURL),
            fetch(airURL)
        ]);

        if (!weatherResponse.ok) throw new Error("Weather service unavailable.");

        const weatherData = await weatherResponse.json();

        const airData = airResponse.ok ? await airResponse.json() : null;

        updateDashboard(location, weatherData, airData);

        showToast("Environmental analysis completed.");

    } catch (error) {

        showToast(error.message || "Unable to retrieve weather data.");

    } finally {

        button.disabled = false;
        button.textContent = "Analyse Location →";

    }
}

function weatherDescription(code) {

    if (code === 0) return "Clear sky";
    if ([1, 2].includes(code)) return "Mainly clear / Partly cloudy";
    if (code === 3) return "Overcast conditions";
    if ([45, 48].includes(code)) return "Foggy conditions";
    if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
    if ([61, 63, 65, 66, 67].includes(code)) return "Rain";
    if ([71, 73, 75, 77].includes(code)) return "Snow";
    if ([80, 81, 82].includes(code)) return "Rain showers";
    if ([85, 86].includes(code)) return "Snow showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Variable conditions";
}

function riskLabel(score) {
    if (score >= 70) return "HIGH RISK";
    if (score >= 40) return "MODERATE RISK";
    return "LOW RISK";
}

function updateDashboard(location, data, airData) {

    const current = data.current;

    const temperature = current.temperature_2m;
    const feelsLike = current.apparent_temperature;
    const humidity = current.relative_humidity_2m;
    const wind = current.wind_speed_10m;
    const visibility = current.visibility / 1000;
    const precipitation = current.precipitation;
    const code = current.weather_code;

    const aqi = airData?.current?.us_aqi ?? null;

    document.getElementById("cityName").textContent =
        `${location.name}, ${location.country}`;

    document.getElementById("temperature").textContent =
        `${Math.round(temperature)}°`;

    document.getElementById("weatherIcon").textContent =
        [45, 48].includes(code) ? "🌫" :
        [71, 73, 75, 77, 85, 86].includes(code) ? "❄" :
        [61, 63, 65, 80, 81, 82].includes(code) ? "🌧" :
        code === 0 ? "☀" : "☁";

    document.getElementById("weatherDescription").textContent =
        weatherDescription(code);

    document.getElementById("feelsLike").textContent =
        `${Math.round(feelsLike)}°C`;

    document.getElementById("humidity").textContent =
        `${humidity}%`;

    document.getElementById("wind").textContent =
        `${Math.round(wind)} km/h`;

    document.getElementById("visibility").textContent =
        `${visibility.toFixed(1)} km`;

    document.getElementById("aqi").textContent =
        aqi === null ? "N/A" : aqi;

    document.getElementById("aqiDescription").textContent =
        aqi === null ? "Data unavailable" :
        aqi <= 50 ? "Good air quality" :
        aqi <= 100 ? "Moderate air quality" :
        aqi <= 150 ? "Unhealthy for sensitive groups" :
        aqi <= 200 ? "Unhealthy air quality" :
        aqi <= 300 ? "Very unhealthy air quality" :
        "Hazardous air quality";

    document.getElementById("precipitation").textContent =
        `${precipitation} mm`;

    calculateRisk(temperature, humidity, wind, visibility, aqi, code);

    updateChart(data.hourly);

}

function calculateRisk(temp, humidity, wind, visibility, aqi, code) {

    const cold = Math.min(100, Math.max(0, (15 - temp) * 5));

    const fog = Math.min(100, Math.max(0,
        (10 - visibility) * 10 + (humidity >= 85 ? 20 : 0)
    ));

    const windRisk = Math.min(100, Math.max(0, (wind - 15) * 3));

    const airRisk = aqi === null ? 0 :
        Math.min(100, Math.max(0, (aqi - 50) / 2.5));

    const weatherRisk =
        [45, 48].includes(code) ? 70 :
        [71, 73, 75, 77, 85, 86].includes(code) ? 80 :
        [95, 96, 99].includes(code) ? 90 :
        0;

    const overall = Math.round(
        cold * 0.30 +
        fog * 0.30 +
        windRisk * 0.15 +
        airRisk * 0.15 +
        weatherRisk * 0.10
    );

    const score = Math.min(100, overall);

    document.getElementById("riskScore").textContent = score;

    document.getElementById("riskProgress").style.width =
        `${score}%`;

    const level = riskLabel(score);

    document.getElementById("riskLevel").textContent = level;

    document.getElementById("riskMessage").textContent =
        score >= 70 ? "Environmental conditions require increased caution." :
        score >= 40 ? "Some environmental conditions may affect outdoor activities." :
        "Current measured conditions indicate relatively low winter risk.";

    const progress = document.getElementById("riskProgress");

    progress.style.background =
        score >= 70 ? "#ff647c" :
        score >= 40 ? "#ffbb55" : "#36d69a";

    setRisk("cold", cold);
    setRisk("fog", fog);
    setRisk("wind", windRisk);
    setRisk("air", airRisk);

    generateRecommendations(temp, wind, visibility, aqi, humidity, code);

}

function setRisk(type, value) {

    const label = value >= 70 ? "HIGH" :
        value >= 40 ? "MODERATE" : "LOW";

    document.getElementById(`${type}Risk`).textContent =
        `${label} · ${Math.round(value)}`;

    const messages = {
        cold: "Temperature-related exposure indicator",
        fog: "Visibility and humidity indicator",
        wind: "Wind speed indicator",
        air: "Air quality indicator"
    };

    document.getElementById(`${type}Message`).textContent =
        messages[type];

}

function generateRecommendations(temp, wind, visibility, aqi, humidity, code) {

    let recommendations = [];

    if (temp < 10) {
        recommendations.push([
            "Cold Weather Protection",
            "Wear warm layers and minimise prolonged exposure to low temperatures."
        ]);
    } else {
        recommendations.push([
            "Temperature Conditions",
            "Current temperature does not indicate severe cold exposure. Dress according to local conditions."
        ]);
    }

    if (visibility < 2 || [45, 48].includes(code)) {
        recommendations.push([
            "Visibility Alert",
            "Visibility is reduced. Avoid unnecessary travel and use appropriate lighting if driving."
        ]);
    } else {
        recommendations.push([
            "Travel Visibility",
            "Visibility is currently favourable. Continue monitoring local road conditions."
        ]);
    }

    if (wind > 30) {
        recommendations.push([
            "Wind Advisory",
            "Strong winds may affect outdoor activities. Exercise caution in exposed areas."
        ]);
    } else {
        recommendations.push([
            "Wind Conditions",
            "Wind conditions are relatively manageable based on the current measurement."
        ]);
    }

    if (aqi === null) {
        recommendations.push([
            "Air Quality",
            "Air-quality information is unavailable. Check your local official air-quality service."
        ]);
    } else if (aqi > 100) {
        recommendations.push([
            "Air Quality Advisory",
            "Limit prolonged strenuous outdoor activity, particularly if you are sensitive to air pollution."
        ]);
    } else {
        recommendations.push([
            "Air Quality",
            "Current AQI readings are comparatively favourable. Continue monitoring local conditions."
        ]);
    }

    if (humidity > 85) {
        recommendations.push([
            "Humidity Monitoring",
            "High humidity can contribute to fog formation when temperatures and other conditions are favourable."
        ]);
    }

    if ([95, 96, 99].includes(code)) {
        recommendations.push([
            "Thunderstorm Caution",
            "Postpone exposed outdoor activities and follow official weather warnings."
        ]);
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        recommendations.push([
            "Snowfall Caution",
            "Snowfall can affect road conditions. Check official travel advisories before departure."
        ]);
    }

    const container = document.getElementById("recommendationList");

    container.innerHTML = recommendations.map(item => `
        <div class="recommendation">
            <strong>✦ ${item[0]}</strong>
            ${item[1]}
        </div>
    `).join("");

}

function updateChart(hourly) {

    const now = new Date();

    const entries = hourly.time
        .map((time, index) => ({
            time: new Date(time),
            value: hourly.temperature_2m[index]
        }))
        .filter(item =>
            item.time >= now &&
            item.time <= new Date(now.getTime() + 24 * 60 * 60 * 1000)
        );

    const labels = entries.map(item =>
        item.time.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit"
        })
    );

    const values = entries.map(item => item.value);

    const ctx = document.getElementById("weatherChart");

    if (weatherChart) weatherChart.destroy();

    weatherChart = new Chart(ctx, {
        type: "line",
        data: {
            labels,
            datasets: [{
                label: "Temperature °C",
                data: values,
                borderColor: "#55b9ff",
                backgroundColor: "rgba(85,185,255,0.12)",
                fill: true,
                tension: 0.4,
                pointRadius: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: "#a9bdd4"
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "#91a4bd",
                        maxTicksLimit: 8
                    },
                    grid: {
                        color: "#263850"
                    }
                },
                y: {
                    ticks: {
                        color: "#91a4bd"
                    },
                    grid: {
                        color: "#263850"
                    }
                }
            }
        }
    });

}

document.getElementById("cityInput").addEventListener("keydown", event => {
    if (event.key === "Enter") searchCity();
});

searchCity();