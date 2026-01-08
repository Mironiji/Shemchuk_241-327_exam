const API_KEY = "a91c1741-5305-49be-ac15-432bd91ce6c9";
const BASE_URL = "http://exam-api-courses.std-900.ist.mospolytech.ru";

async function getData(endpoint) {
    const response = await fetch(
        `${BASE_URL}${endpoint}?api_key=${API_KEY}`
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Ошибка API");
    }

    return response.json();
}