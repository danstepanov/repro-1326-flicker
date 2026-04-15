/**
 * Repro for nativewind/nativewind#1326
 * TextInput flickering when typing after navigating from a screen with transitions
 *
 * Steps:
 * 1. Tap "Go to Input Screen"
 * 2. Type in the TextInput
 * 3. Watch for flickering/flashing on the input field
 */
import { Stack, Link } from 'expo-router';
import { Text, View, Pressable } from 'react-native';

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-white gap-6 p-4">
      <Stack.Screen options={{ title: 'Home (#1326)' }} />

      <Text className="text-xl font-bold text-gray-900">
        TextInput Flicker Repro
      </Text>

      <View className="bg-blue-100 p-4 rounded-xl transition-colors duration-300">
        <Text className="text-blue-900">
          This view has transition-colors
        </Text>
      </View>

      <Link href="/details" asChild>
        <Pressable className="bg-blue-500 active:bg-blue-700 px-8 py-4 rounded-xl">
          <Text className="text-white text-lg font-semibold">
            Go to Input Screen
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}
