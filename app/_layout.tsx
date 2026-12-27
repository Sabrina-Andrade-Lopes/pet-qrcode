import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { ThemeProviderContext, useAppTheme } from "@/contexts/ThemeContext";

export const unstable_settings = {
  anchor: "(tabs)",
};

function NavegacaoPrincipal() {
  const { theme } = useAppTheme();

  return (
    <ThemeProvider value={theme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        <Stack.Screen
          name="modal"
          options={{
            presentation: "modal",
            title: "Modal",
          }}
        />
      </Stack>

      <StatusBar style={theme === "dark" ? "light" : "dark"} />
    </ThemeProvider>
  );
}
// ----####---- INICIO: Configuração do contexto de tema ----####----
export default function RootLayout() {
  return (
    <ThemeProviderContext>
      <NavegacaoPrincipal />
    </ThemeProviderContext>
  );
}
// ----####---- FIM: Configuração do contexto de tema ----####----