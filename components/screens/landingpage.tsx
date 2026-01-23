import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useNotes } from "../../contexts/NotesContext";
import AddNoteButton from "./AddNoteButton";
import NotesCard from "./notescard";

export default function LandingPage() {
  const { notes } = useNotes();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Notes</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <NotesCard note={item} />}
      />

      <AddNoteButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 12,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    alignSelf: "center",
    marginBottom: 20,
  },
  list: {
    paddingBottom: 100,
  },
});
