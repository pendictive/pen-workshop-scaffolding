import type { AppConfig } from "@/lib";

export function loadConfig(): AppConfig {
  return {
    apiUrl: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api",
    appName: import.meta.env.VITE_APP_NAME ?? "Task Manager",
    maxTasks: Number(import.meta.env.VITE_MAX_TASKS ?? "100"),
    enableNotifications: import.meta.env.VITE_ENABLE_NOTIFICATIONS === "true",
  };
}
