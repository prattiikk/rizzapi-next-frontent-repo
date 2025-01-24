"use client"
import { useState, useEffect } from "react";

export const useTheme = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Only run this effect on the client side
    if (typeof window !== "undefined") {
      // Determine initial theme
      const savedTheme = localStorage.getItem("theme");
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

      let initialTheme: "light" | "dark" = "light";
      
      if (savedTheme === "dark" || savedTheme === "light") {
        initialTheme = savedTheme;
      } else if (systemPrefersDark) {
        initialTheme = "dark";
      }

      // Set the theme and mark as initialized
      setTheme(initialTheme);
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    // Only update DOM when initialized and on client side
    if (isInitialized && typeof document !== "undefined") {
      const root = document.documentElement;

      // Remove existing theme classes
      root.classList.remove("light", "dark");

      // Add current theme class
      root.classList.add(theme);

      // Save to local storage
      localStorage.setItem("theme", theme);
    }
  }, [theme, isInitialized]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return {
    theme,
    toggleTheme,
    isInitialized,
  };
};