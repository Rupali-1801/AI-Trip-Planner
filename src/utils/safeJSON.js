// utils/safeJSON.js
export function parseJSONSafe(str) {
  if (!str || str === "null" || str === "undefined") return null;
  try {
    return JSON.parse(str);
  } catch (err) {
    console.error("Failed to parse JSON:", err);
    return null;
  }
}
