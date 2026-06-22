import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Details() {
  const { name } = useLocalSearchParams();

  return (
    <>
      <Stack.Screen
        options={{
          title: String(name),
          headerTitleAlign: "center",
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: "#ffffff",
          },
          headerTitleStyle: {
            fontSize: 22,
            fontWeight: "700",
          },
        }}
      />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>{name}</Text>
          <Text>
            Pokémon are fascinating creatures that inhabit a vast and diverse
            world filled with adventure, mystery, and friendship. Each Pokémon
            possesses unique abilities, characteristics, and elemental types
            that make it different from every other species. Some Pokémon live
            in deep forests, while others can be found in oceans, mountains,
            deserts, caves, or even bustling cities alongside humans. Trainers
            travel across regions to discover, catch, train, and bond with these
            amazing creatures. One of the most exciting aspects of Pokémon is
            their ability to evolve. As Pokémon gain experience through battles
            and training, many of them transform into stronger and more powerful
            forms. Evolution often changes a Pokémon's appearance, abilities,
            and battle potential, making it an important part of a trainer's
            journey. Some Pokémon evolve through leveling up, while others
            require special items, friendship, trading, or unique environmental
            conditions. Pokémon battles are a central part of the Pokémon
            universe. Trainers test their skills by strategically selecting
            moves and taking advantage of elemental strengths and weaknesses.
            Fire-type Pokémon often have an advantage over Grass-type Pokémon,
            while Water-type Pokémon can be effective against Fire-types.
            Understanding these type matchups is essential for becoming a
            successful trainer. With more than a dozen elemental types, battles
            become both challenging and rewarding. The bond between a Pokémon
            and its trainer is often the most important factor in their success.
            Trainers who care for their Pokémon, understand their personalities,
            and train them with patience often develop strong relationships that
            lead to remarkable achievements. Throughout their adventures,
            trainers and Pokémon learn valuable lessons about teamwork, trust,
            perseverance, and friendship. Pokémon come in many shapes and sizes.
            Some are small and adorable companions, while others are gigantic
            and incredibly powerful creatures capable of extraordinary feats.
            Certain legendary Pokémon are said to control aspects of nature,
            time, space, or weather, making them among the rarest and most
            respected beings in the Pokémon world. These legendary Pokémon are
            often surrounded by myths and stories passed down through
            generations. Exploration is another important part of the Pokémon
            experience. Trainers travel through forests, caves, rivers,
            mountains, and towns while discovering new Pokémon species and
            uncovering hidden secrets. Every region introduces unique cultures,
            environments, and Pokémon, encouraging endless exploration and
            learning. The excitement of finding a rare Pokémon in an unexpected
            location is one of the most memorable moments for any trainer.
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textTransform: "uppercase",
    textAlign: "center",
  },
});
