export default function useLeftSwipeable() {
    return {
        overshootLeft: false,
        friction: 1,
        leftThreshold: 35,
        dragOffsetFromLeft: 35,
        dragOffsetFromRight: -35,
    };
}
