export async function getCity(input) {
    
    const url =
        `https://geocoding-api.open-meteo.com/v1/search`+
        `?name=${input}` +
        `&format=json` +
        `&language=ru`;

    const response = await fetch(url);

    if(!response.ok){
        throw new Error('Ошибка битч');
    }

    return response.json();

}