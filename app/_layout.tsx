import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { TaskProvider } from '@/core/context/TaskContext';
import { useColorScheme } from '@/presentation/theme/hooks/useColorScheme';
import { useThemeColor } from '@/presentation/theme/hooks/useThemeColor';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const primaryColor = useThemeColor({}, 'primary')
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <TaskProvider>
        <Stack>
          <Stack.Screen name="index" options={{ 
            headerShown: true,
            title: '',
            headerStyle: { backgroundColor: primaryColor },
            headerShadowVisible: false,
          }} />
          <Stack.Screen name="add-task" options={{
            presentation: 'modal',
            title: 'Nueva Tarea',
            headerShown: true,
          }} />
        </Stack>
      <StatusBar style="auto" />
      </TaskProvider>
    </ThemeProvider>
  );
}
