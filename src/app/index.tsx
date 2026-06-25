import { Link } from 'expo-router';
import { View, Text } from 'react-native';
import { useAppStore } from '@/hooks/store';

export default function HomeScreen() {
  const currentTier = useAppStore((state) => state.currentTier);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold mb-4">מסך הבית</Text>
      <Text className="text-lg text-gray-600">הרמה הנוכחית שלך:</Text>
      <Text className="text-3xl font-bold text-blue-600 mt-2">{currentTier}</Text>
      <Link href="/settings" className="mt-8 bg-blue-600 px-6 py-3 rounded-xl">
          <Text className="text-white font-bold text-lg">עבור להגדרות</Text>
      </Link>
    </View>
  );
}