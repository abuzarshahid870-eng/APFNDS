
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});
export const aiCheckNews = async (news_text) => {
  const response = await API.post("/ai-check", {
    news_text: news_text,
  });

  return response.data;
};

export default API;
