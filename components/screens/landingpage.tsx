import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import NotesCard from "./notescard";
import AddNoteButton from "./AddNoteButton";
import { useNotes } from "../../contexts/NotesContext";

export default function LandingPage() {
  const { notes } = useNotes();

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Your Notes</Text>

      {/* Notes Grid */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <NotesCard note={item} />
        )}
      />

      {/* Floating Add Button */}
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