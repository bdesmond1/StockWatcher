export const callWeatherApi = async () => {
    var apiURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${API_KEY}&units=imperial`;

    try {
      const response = await fetch(apiURL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed: ' + response.status);
      }

      console.log('Weather data:', data);
      return data;
    } catch (e) {
      console.log('Error calling weather API:', e.message);
    }
  };