import { Stack } from 'expo-router';
import { NotesProvider } from '../contexts/NotesContext';

export default function RootLayout() {
  return (
    <NotesProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="add-note" options={{ presentation: 'modal' }} />
        <Stack.Screen name="note/[id]" options={{ headerShown: false }} />
      </Stack>
    </NotesProvider>
  );
}