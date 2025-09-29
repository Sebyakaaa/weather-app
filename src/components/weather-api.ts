async function getWeather(cityName: string) {
    const BASE_URL = `https://wttr.in/${cityName}?format=j1`;
    let statusCode

    try {
        const weather = await fetch(BASE_URL);
        statusCode = weather.ok;

        if (statusCode) {
            const data = await weather.json();
            console.log(statusCode);
            console.log(data);
            const city = data.nearest_area[0].areaName[0].value
            const temperature = data.current_condition[0].temp_C
            const temperatureF = data.current_condition[0].temp_F
            const condition = data.current_condition[0].weatherDesc[0].value

            return {
                city,
                temperature,
                temperatureF,
                condition,
                data
            }
        } else { throw new Error("error"); }
    } catch (error) {
        if (!statusCode) {
            throw new Error("City not found");
        }
        throw error;
    }
}

export { getWeather };
