import { Stack, useRouter } from "expo-router";
import { Pressable, Text, Image } from "react-native";

function LogoTitle() {
  return (
    <Image
      style={{ width: 30, height: 30 }}
      source={{
        uri: "https://i0.wp.com/everyday.codes/wp-content/uploads/2019/06/react-native-1024x631-1024x631.png?resize=680%2C419&ssl=1",
      }}
    />
  );
}

export default function RootLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#6a51ae" },
        headerTintColor: "#fff",
        headerTitleAlign: "center",
        headerTitle: () => <LogoTitle />,
        headerRight: () => (
          <Pressable onPress={() => alert("Menu button pressed!")}>
            <Text style={{ color: "#fff", fontSize: 16 }}>Menú</Text>
          </Pressable>
        ),
      }}
    >
      {/* HOME */}
      <Stack.Screen
        name="index"
        options={{
          headerLeft: () => (
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
              Home
            </Text>
          ),
        }}
      />

      {/* ABOUT */}
      <Stack.Screen
        name="about"
        options={{
        }}
      />
    </Stack>
  );
}
