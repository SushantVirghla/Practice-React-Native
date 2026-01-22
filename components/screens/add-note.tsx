import { View, TextInput, StyleSheet, Button, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useNotes } from "../../contexts/NotesContext";

export default function AddNote() {
  const router = useRouter();
  const { addNote } = useNotes();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert("Empty Note", "Please add a title or content to save the note.");
      return;
    }

    addNote(title.trim() || "Untitled", content.trim());
    console.log("Saved:", title, content);
    router.back();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        style={styles.title}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Write your note..."
        style={styles.content}
        value={content}
        onChangeText={setContent}
        multiline
      />

      <Button
        title="Save Note"
        onPress={handleSave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  content: {
    flex: 1,
    textAlignVertical: "top",
    fontSize: 16,
    marginBottom: 20,
  },
});