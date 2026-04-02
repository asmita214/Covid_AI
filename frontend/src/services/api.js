const BASE_URL = import.meta.env.VITE_API_URL;

export const getPredictions = async () => {
  const res = await fetch(`${BASE_URL}/predict`);
  const data = await res.json();
  return data.predictions;
};