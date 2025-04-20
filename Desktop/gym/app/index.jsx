import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp
} from 'react-native-responsive-screen';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';

const Index = () => {
  const router = useRouter();
  return (
    <View className="flex-1 relative">
      <StatusBar style="light" />

      {/* Background Image */}
      <Image
        source={require('../assets/images/welcome.png')}
        className="absolute h-full w-full"
        resizeMode="cover"
      />

      {/* Gradient Overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)']}
        style={{
          position: 'absolute',
          bottom: 0,
          height: hp(55),
          width: '100%',
        }}
      />

      {/* Content */}
      <View className="flex-1 flex justify-end items-center px-6 pb-10">
        {/* Animated Text */}
        <Animated.Text
          entering={FadeInDown.delay(300).duration(800)}
          style={{ fontSize: hp(5) }}
          className="text-white font-extrabold text-center leading-snug tracking-wide mb-1"
        >
          Best <Text className="text-red-500">Workouts</Text>
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(600).duration(800)}
          style={{ fontSize: hp(5) }}
          className="text-white font-extrabold text-center leading-snug tracking-wide mb-8"
        >
          For Us
        </Animated.Text>

        {/* Animated Get Started Button */}
        <Animated.View
          entering={FadeInDown.delay(900).duration(800)}
          style={{
            height: hp(7),
            width: wp(80),
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.2,
            shadowRadius: 10,
            elevation: 5,
          }}
        >
          <TouchableOpacity 
          onPress={() => router.push('home')}
            style={{ flex: 1 }}
            className="bg-rose-500 rounded-full flex items-center justify-center border-[1px] border-white"
          >
            <Text
              style={{ fontSize: hp(2.4) }}
              className="text-white font-semibold tracking-wider"
            >
              Get Started
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

export default Index;
