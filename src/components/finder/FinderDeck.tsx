import { forwardRef, type ReactNode, useCallback, useImperativeHandle, useMemo, useRef, useState } from "react";
import { Animated, Dimensions, PanResponder, StyleSheet, View } from "react-native";
import type { FinderCardModel } from "@/types/view-models";

const { width: screenWidth } = Dimensions.get("window");
const swipeThreshold = screenWidth * 0.25;
const swipeDistance = screenWidth * 1.1;

export type FinderDeckHandle = {
  swipeLeft: () => void;
  swipeRight: () => void;
};

type FinderDeckProps = {
  cards: FinderCardModel[];
  renderCard: (pet: FinderCardModel) => ReactNode;
  infinite?: boolean;
  stackSize?: number;
};

export const FinderDeck = forwardRef<FinderDeckHandle, FinderDeckProps>(function FinderDeck(
  { cards, renderCard, infinite = true, stackSize = 3 },
  ref
) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const position = useRef(new Animated.ValueXY()).current;

  const resetPosition = useCallback(() => {
    position.setValue({ x: 0, y: 0 });
  }, [position]);

  const moveToNextCard = useCallback(() => {
    setCurrentIndex((previousIndex) => {
      if (!cards.length) {
        return previousIndex;
      }

      if (infinite) {
        return (previousIndex + 1) % cards.length;
      }

      return Math.min(previousIndex + 1, cards.length - 1);
    });
    resetPosition();
  }, [cards.length, infinite, resetPosition]);

  const swipeCard = useCallback(
    (direction: -1 | 1) => {
      if (!cards.length) {
        return;
      }

      Animated.parallel([
        Animated.timing(position.x, {
          toValue: direction * swipeDistance,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(position.y, {
          toValue: -18,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          moveToNextCard();
        }
      });
    },
    [cards.length, moveToNextCard, position.x, position.y]
  );

  useImperativeHandle(
    ref,
    () => ({
      swipeLeft: () => swipeCard(-1),
      swipeRight: () => swipeCard(1),
    }),
    [swipeCard]
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) =>
          Math.abs(gestureState.dx) > 6 || Math.abs(gestureState.dy) > 6,
        onPanResponderMove: (_, gestureState) => {
          position.setValue({ x: gestureState.dx, y: gestureState.dy * 0.15 });
        },
        onPanResponderRelease: (_, gestureState) => {
          if (Math.abs(gestureState.dx) > swipeThreshold) {
            swipeCard(gestureState.dx > 0 ? 1 : -1);
            return;
          }

          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
          }).start();
        },
        onPanResponderTerminate: () => {
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
          }).start();
        },
      }),
    [position, swipeCard]
  );

  const topCardRotation = position.x.interpolate({
    inputRange: [-screenWidth, 0, screenWidth],
    outputRange: ["-12deg", "0deg", "12deg"],
  });

  const topCardAnimatedStyle = {
    transform: [...position.getTranslateTransform(), { rotate: topCardRotation }],
  };

  const topCardCount = Math.min(stackSize, cards.length);
  const visibleCards = Array.from({ length: topCardCount }, (_, offset) => {
    const cardIndex = infinite ? (currentIndex + offset) % cards.length : currentIndex + offset;

    return {
      card: cards[cardIndex],
      offset,
    };
  }).filter((item) => item.card);

  return (
    <View style={styles.container}>
      {visibleCards
        .slice()
        .reverse()
        .map(({ card, offset }) => {
          const isTopCard = offset === 0;
          const cardStyle = [
            styles.cardLayer,
            {
              transform: [{ scale: 1 - offset * 0.05 }, { translateY: offset * 14 }],
              opacity: 1 - offset * 0.12,
              zIndex: visibleCards.length - offset,
            },
          ];

          if (isTopCard) {
            return (
              <Animated.View
                key={`${card.id}-${currentIndex}`}
                style={[cardStyle, topCardAnimatedStyle]}
                {...panResponder.panHandlers}
              >
                {renderCard(card)}
              </Animated.View>
            );
          }

          return (
            <Animated.View key={`${card.id}-${offset}-${currentIndex}`} pointerEvents="none" style={cardStyle}>
              {renderCard(card)}
            </Animated.View>
          );
        })}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardLayer: {
    ...StyleSheet.absoluteFillObject,
  },
});
