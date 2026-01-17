const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body:
      options.body && options.method !== "GET"
        ? options.body
        : undefined,
  };

  try {
    console.log("📤 API Call:", endpoint, config.method);

    const response = await fetch(url, config);

    const text = await response.text();
    console.log("📥 API Response Status:", response.status);
    console.log("📥 API Response Text:", text.substring(0, 200));

    let data = {};
    if (text.trim()) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { result: text };
      }
    }

    if (!response.ok) {
      throw new Error(data.error || "API request failed");
    }

    return data;
  } catch (err) {
    console.error("❌ API Error:", err);
    throw err;
  }
};

export default API_BASE_URL;
