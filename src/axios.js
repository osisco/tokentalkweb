import axios from "axios";
export const makeRequset = axios.create({
  baseURL: "http://localhost:8800",
});
