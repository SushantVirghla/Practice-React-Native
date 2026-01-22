import ViewNote from '../../components/screens/[id]';

import { Stack } from 'expo-router';

export default function ViewNoteScreen() {
  return (
    <>
      <Stack.Screen 
        options={{ 
          headerShown: true,
          headerTitle: '',
          headerBackTitle: 'Notes',
        }} 
      />
      <ViewNote />
    </>
  );
}