import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';

const sliderImage = [
  require('../assets/images/slide1.png'),
  require('../assets/images/slide2.png'),
  require('../assets/images/slide3.png'),
  require('../assets/images/slide4.png'),
  require('../assets/images/slide5.png'),
];

const { width } = Dimensions.get('window');

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTouched, setIsTouched] = useState(false);
  const flatListRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isTouched) return;

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % sliderImage.length;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex, isTouched]);

  const renderItem = ({ item }) => (
    <View style={styles.imageContainer}>
      <Image source={item} style={styles.image} resizeMode="cover" />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Never Surrender</Text>
     

      <TouchableWithoutFeedback
        onPressIn={() => setIsTouched(true)}
        onPressOut={() => {
          setTimeout(() => {
            setIsTouched(false);
          }, 4000);
        }}
      >
        <Animated.FlatList
          ref={flatListRef}
          data={sliderImage}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          onMomentumScrollEnd={(event) => {
            const index = Math.floor(
              event.nativeEvent.contentOffset.x / width
            );
            setCurrentIndex(index);
          }}
        />
      </TouchableWithoutFeedback>

      <View style={styles.pageIndicators}>
        {sliderImage.map((_, index) => {
          const scale = scrollX.interpolate({
            inputRange: [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ],
            outputRange: [1, 1.5, 1],
            extrapolate: 'clamp',
          });

          const backgroundColor = scrollX.interpolate({
            inputRange: [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ],
            outputRange: ['#ccc', '#333', '#ccc'],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={index}
              style={[
                styles.pageIndicator,
                {
                  transform: [{ scale }],
                  backgroundColor,
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  imageContainer: {
    width: width - 32,
    height: 220,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#eaeaea',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  pageIndicators: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 6,
  },
});

export default Slider;
