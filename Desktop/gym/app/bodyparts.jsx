import { View, Text, FlatList, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp
} from 'react-native-responsive-screen';

import { useRouter } from 'expo-router';

const bodyParts = [
  { name: 'back', image: require('../assets/images/back.png') },
  { name: 'cardio', image: require('../assets/images/cardio.png') },
  { name: 'lower arms', image: require('../assets/images/lowerArms.png') },
  { name: 'lower legs', image: require('../assets/images/lowerLegs.png') },
  { name: 'chest', image: require('../assets/images/chest.png') },
  { name: 'neck', image: require('../assets/images/neck.png') },
  { name: 'shoulders', image: require('../assets/images/shoulders.png') },
  { name: 'upper arms', image: require('../assets/images/upperArms.png') },
  { name: 'upper legs', image: require('../assets/images/upperLegs.png') },
  { name: 'waist', image: require('../assets/images/waist.png') },
];

const Bodyparts = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercises</Text>
      <FlatList
        data={bodyParts}
        numColumns={2}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => <BodypartCard router={router} item={item} />}
      />
    </View>
  );
};

const BodypartCard = ({ item, router }) => {
  return (
    <TouchableOpacity style={styles.card}
    onPress={()=> router.push({pathname: '/exersise', params: item})}>
      <ImageBackground
        source={item.image}
        style={styles.image}
        imageStyle={{ borderRadius: wp(2) }}
      >
        <View style={styles.overlay}>
          <Text style={styles.cardText}>{item.name.toUpperCase()}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(4),
    marginTop: hp(2),
  },
  title: {
    fontSize: hp(3),
    fontWeight: '600',
    color: '#333',
  },
  listContainer: {
    paddingBottom: hp(10),
    paddingTop: hp(2),
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  card: {
    width: wp(45),
    height: wp(45),
    borderRadius: wp(2),
    overflow: 'hidden',
    marginBottom: hp(3),
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingVertical: hp(0.8),
    alignItems: 'center',
  },
  cardText: {
    fontSize: hp(2),
    color: '#fff',
    fontWeight: '600',
  },
});

export default Bodyparts;
