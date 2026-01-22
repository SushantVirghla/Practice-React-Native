import { useRouter } from "expo-router";
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const CARD_SIZE = Dimensions.get("window").width / 2 - 24;

export default function NotesCard({ note }: any) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        router.push({
          pathname: "/note/[id]",
          params: {
            id: note.id,
            title: note.title,
            content: note.content,
          },
        });
      }}
    >
      <Text style={styles.title} numberOfLines={1}>
        {note.title}
      </Text>

      <Text style={styles.content} numberOfLines={4}>
        {note.content}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    backgroundColor: "#e1d4f8ff",
    borderRadius: 12,
    padding: 12,
    margin: 6,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },
  content: {
    fontSize: 13,
    color: "#555",
  },
});
