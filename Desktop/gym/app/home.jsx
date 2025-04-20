import { View, Text, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp
} from 'react-native-responsive-screen';
import Slider from './slider';
import Bodyparts from './Bodyparts';





const Home = () => {
  return (
    <SafeAreaView className="flex-1 bg-white flex space-y-5 " edges={['top']} >
      <StatusBar style='dark' />

      <View className="flex-row justify-between items-center mx-5">
      <View className="space-y-2">
      <Text style={{fontSize: hp(4.5)}} 
      className="font-bold tracking-wide text-neutral-700">
      
        READY TO
      </Text>

      <Text style={{fontSize: hp(4.5)}} 
      className="font-bold tracking-wide text-rose-500">
      
        WORKOUT
      </Text>

      </View>

      <View className="flex justify-center items-center space-y-2">
      <Image source={require('../assets/images/avatar.png')}
        style={{height:hp(6), width:hp(6)}}
        className="rounded-full"
      />
      <View
      style={{height:hp(5.5), width:hp(5.5)}} className="bg-neutral-200 mt-5 rounded-full border-[3px] border-neutral-300 flex justify-center items-center">
        <Ionicons name="notifications" size={hp(3)} color="gray" />
      </View>


      </View>

      </View>
      <View>
      <Slider/>
      </View>
      <View className="flex-1">
      <Bodyparts/>
      </View>
    </SafeAreaView>
  )
}

export default Home