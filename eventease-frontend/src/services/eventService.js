import axios from 'axios';

const BASE_URL = 'http://localhost:8000/api/events';

export const getMyEvents = async (organizerId, token) => {
  try {
    const res = await axios.get(`${BASE_URL}?organizerId=${organizerId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data.events || res.data; // adjust if your backend uses different key
  } catch (err) {
    console.error('Failed to fetch events:', err);
    throw err;
  }
};
