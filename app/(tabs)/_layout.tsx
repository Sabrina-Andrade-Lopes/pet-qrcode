import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useAppTheme } from "@/contexts/ThemeContext";

export default function TabLayout() {
  const { theme } = useAppTheme();

  const cores = {
    light: {
      fundo: "#FFFFFF",
      selecionado: "#2196F3",
      inativo: "#777777",
      borda: "#DDDDDD",
    },
    dark: {
      fundo: "#151718",
      selecionado: "#64B5F6",
      inativo: "#AAAAAA",
      borda: "#333333",
    },
  }[theme];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarButton: HapticTab,

        tabBarActiveTintColor: cores.selecionado,

        tabBarInactiveTintColor: cores.inativo,

        tabBarStyle: {
          backgroundColor: cores.fundo,
          borderTopColor: cores.borda,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="house.fill"
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="paperplane.fill"
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}