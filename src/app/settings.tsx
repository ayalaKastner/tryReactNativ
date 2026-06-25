import { Link } from 'expo-router';
import { View, Text, TouchableOpacity } from 'react-native';
import { TIERS } from '@/constants/types';
import { useAppStore } from '@/hooks/store';

export default function SettingsScreen() {
  const dispatch = useAppStore((state) => state.dispatch);
  const currentTier = useAppStore((state) => state.currentTier);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold mb-8">הגדרות</Text>
      <Text className="text-lg text-gray-600 mb-6">בחר רמה:</Text>

      {TIERS.map((tier) => (
        <TouchableOpacity
          key={tier}
          onPress={() => dispatch({ type: 'UPGRADE_TIER', newTier: tier })}
          className={`w-48 py-3 px-6 rounded-xl mb-4 ${
            currentTier === tier ? 'bg-blue-600' : 'bg-gray-200'
          }`}
        >
          <Text className={`text-center font-bold text-lg ${
            currentTier === tier ? 'text-white' : 'text-gray-700'
          }`}>
            {tier}
          </Text>
        </TouchableOpacity>
      ))}
      <Link href="/" className="mt-8 bg-gray-400 px-6 py-3 rounded-xl">
          <Text className="text-white font-bold text-lg">חזור לבית</Text>
      </Link>
    </View>
  );
}