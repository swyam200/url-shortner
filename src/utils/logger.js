export function logEvent(action, details = {}) {
  const logs = JSON.parse(localStorage.getItem("appLogs") || "[]");

  const logEntry = {
    action,
    details,
    timestamp: new Date().toISOString(),
  };

  logs.push(logEntry);
  localStorage.setItem("appLogs", JSON.stringify(logs));
  if (process.env.NODE_ENV === "development") {
    console.info("LOG:", logEntry);
  }
}
