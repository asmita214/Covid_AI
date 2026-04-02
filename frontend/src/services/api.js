import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/"
});

export const getPredictions = async () => {
  const res = await API.get("/predict");
  return res.data.predictions;
};