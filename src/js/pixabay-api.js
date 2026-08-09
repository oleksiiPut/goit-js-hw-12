import axios from 'axios';

// Отримай власний ключ на https://pixabay.com/api/docs/ і встав його сюди
const API_KEY = '28245233-b42719d95300d696a532045bb';
const BASE_URL = 'https://pixabay.com/api/';
const PER_PAGE = 15;

axios.defaults.baseURL = BASE_URL;

export async function getImagesByQuery(query, page) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
    page,
    per_page: PER_PAGE,
  };

  const response = await axios.get('', { params });
  return response.data;
}