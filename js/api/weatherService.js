export async function getWeather (){
    const resp = await fetch("https://api.open-meteo.com/v1/forecast?latitude=32.30&longitude=-9.24&current=temperature_2m,wind_speed_10m,rain")
    const data = await resp.json()
    console.log(data)
    return data
}