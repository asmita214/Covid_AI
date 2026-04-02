const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getPredictions = async () => {
  try {
    const res = await fetch(`${BASE_URL}/predict`);
    const data = await res.json();
    return data.predictions;
  } catch (err) {
    console.error("API ERROR:", err);
    return [];
  }
};