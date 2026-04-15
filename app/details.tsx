/**
 * Screen with TextInput to test for flickering
 */
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Stack } from 'expo-router';

export default function Details() {
  const [text, setText] = useState('');

  return (
    <View className="flex-1 items-center justify-center bg-white gap-6 p-4">
      <Stack.Screen options={{ title: 'Input Screen' }} />

      <Text className="text-xl font-bold text-gray-900">
        Type below and watch for flicker
      </Text>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Type here..."
        className="w-full max-w-sm border border-gray-300 rounded-xl px-4 py-3 text-lg text-gray-900 bg-gray-50"
      />

      <TextInput
        placeholder="Another input with transitions..."
        className="w-full max-w-sm border border-blue-300 rounded-xl px-4 py-3 text-lg text-gray-900 bg-blue-50 transition-colors duration-200"
      />

      <Text className="text-xs text-gray-400 text-center px-4">
        If the input field flickers or flashes while typing, the bug is reproduced.
      </Text>
    </View>
  );
}
