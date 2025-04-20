// app/Exersise.jsx

import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { fetchExersisesByBodyParts } from '../api/exersiseDb';
import { StatusBar } from 'expo-status-bar';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp
} from 'react-native-responsive-screen';
import { MotiView } from 'moti';

const Exersise = () => {
  const [exersises, setExersises] = useState([]);
  const router = useRouter();
  const item = useLocalSearchParams();

  useEffect(() => {
    if (item.name) getExersise(item.name);
  }, [item]);

  const getExersise = async (bodypart) => {
    let data = await fetchExersisesByBodyParts(bodypart);
    setExersises(data);
  };

  const handlePress = (exercise) => {
    router.push({
      pathname: '/ExersiseDetails',
      params: {
        id: exercise.id,
        name: exercise.name,
        gifUrl: exercise.gifUrl,
        instructions: JSON.stringify(exercise.instructions),
        target: exercise.target,
        secondaryMuscles: JSON.stringify(exercise.secondaryMuscles),
        equipment: exercise.equipment,
      },
    });
  };

  return (
    <ScrollView className="bg-black">
      <StatusBar style="light" />

      <Image
        source={item?.Image}
        style={{ width: wp(100), height: hp(45) }}
        resizeMode="cover"
      />

      <View className="p-4">
        {exersises?.map((exercise, index) => (
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 100, type: 'timing', duration: 400 }}
            key={exercise.id || index}
          >
            <TouchableOpacity
              className="mb-4 bg-zinc-800 rounded-xl overflow-hidden"
              onPress={() => handlePress(exercise)}
            >
              <Image
                source={{ uri: exercise.gifUrl }}
                style={{ width: wp(100) - 32, height: hp(25), borderRadius: 12 }}
                resizeMode="cover"
              />
              <Text className="text-white text-xl font-semibold p-2 capitalize">
                {exercise.name}
              </Text>
            </TouchableOpacity>
          </MotiView>
        ))}
      </View>
    </ScrollView>
  );
};

export default Exersise;
