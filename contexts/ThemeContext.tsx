import React, { createContext, useContext, useState } from "react";

type ThemeContextType = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProviderContext({
  children,
}: {
  children: React.ReactNode;
// ----####---- INICIO: Configuração do contexto de tema ----####----
}) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
// ----####---- FIM: Configuração do contexto de tema ----####----
export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useAppTheme deve ser usado dentro do ThemeProviderContext",
    );
  }

  return context;
}
