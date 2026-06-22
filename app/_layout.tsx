import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "☰",
        }}
      />

      {/* <Stack.Screen
        name="details"
        options={{
          headerShown: true,
          presentation: "formSheet",
          sheetAllowedDetents: [0.5],
          sheetGrabberVisible: true,
        }}
      /> */}

      <Stack.Screen
        name="details"
        options={{
          presentation: "formSheet",
          headerShown: true,
          headerTitleAlign: "center",
          sheetGrabberVisible: true,
          sheetAllowedDetents: [0.6, 0.9],

          headerStyle: {
            backgroundColor: "#ffffff",
          },

          headerShadowVisible: false,

          contentStyle: {
            backgroundColor: "#F6F8FC",
          },
        }}
      />
    </Stack>
  );
}
