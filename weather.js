const API_KEY = 'e063768fb8546c7d97a9f854a541817b';

// Your OpenWeatherMap API key

const fetchWeather = async () => {
    const city = document.getElementById('city').value.trim();

    if (!city) {
        alert('Please enter a valid city name');
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;

    try {
        console.log("Fetching weather data...");
        console.log("API Request URL:", url);

        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found. Please check the city name.");
            }
            throw new Error(`Error fetching data: ${response.statusText}`);
        }

        const data = await response.json();
        console.log("API Response:", data);

        // Extract temperature and timestamps from the API data
        const temperatures = data.list.map(item => item.main.temp);
        const labels = data.list.map(item => item.dt_txt);

        // Render the weather data as a chart
        renderChart(labels, temperatures);

    } catch (error) {
        console.error("Error:", error);
        alert(`Failed to fetch weather data: ${error.message}`);
    }
};

const renderChart = (labels, data) => {
    const ctx = document.getElementById('weatherChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels, // Time labels
            datasets: [{
                label: 'Temperature (°C)',
                data: data, // Temperature data
                borderColor: 'blue',
                fill: false
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Time'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Temperature (°C)'
                    }
                }
            }
        }
    });
};