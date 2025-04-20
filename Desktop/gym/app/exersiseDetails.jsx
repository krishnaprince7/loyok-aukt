import { View, Text, ScrollView } from 'react-native';
import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from 'react-native-responsive-screen';

const ExersiseDetails = () => {
  const item = useLocalSearchParams();

  const {
    name,
    target,
    secondaryMuscles,
    equipment,
    gifUrl,
    instructions
  } = item;

  const parsedInstructions = Array.isArray(instructions)
    ? instructions
    : JSON.parse(instructions);

  return (
    <ScrollView className="bg-black px-5 pt-6 space-y-6">
      {/* Exercise GIF */}
      <View
        style={{
          width: wp(90),
          height: hp(40),
          borderRadius: 16,
          overflow: 'hidden',
          borderWidth: 2,
          borderColor: '#4ade80',
          alignSelf: 'center'
        }}
      >
        <WebView
          originWhitelist={['*']}
          source={{ uri: gifUrl }}
          style={{ flex: 1 }}
          javaScriptEnabled
          domStorageEnabled
          startInLoadingState
        />
      </View>

      {/* Exercise Name */}
      <Text className="text-white text-3xl font-extrabold tracking-wide text-center">
        {name}
      </Text>

      {/* Info Section */}
      <View className="space-y-3">
        <Text className="text-zinc-400 text-base">
          🎯 <Text className="text-white">Target:</Text> {target}
        </Text>
        <Text className="text-zinc-400 text-base">
          🦾 <Text className="text-white">Secondary:</Text> {secondaryMuscles}
        </Text>
        <Text className="text-zinc-400 text-base">
          🛠 <Text className="text-white">Equipment:</Text> {equipment}
        </Text>
      </View>

      {/* Instructions */}
      <View className="mt-4 space-y-2">
        <Text className="text-white text-2xl font-semibold mb-1">
          Instructions
        </Text>
        {parsedInstructions.map((step, index) => (
          <Text
            key={index}
            className="text-zinc-300 text-base leading-7 tracking-wide"
          >
            {index + 1}. {step}
          </Text>
        ))}
      </View>

      {/* Padding for Scroll */}
      <View style={{ height: hp(6) }} />
    </ScrollView>
  );
};

export default ExersiseDetails;
