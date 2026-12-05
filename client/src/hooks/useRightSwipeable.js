export default function useRightSwipeable() {
    return {
        overshootRight: false,
        friction: 1,
        rightThreshold: 35,
        dragOffsetFromLeft: 35,
        dragOffsetFromRight: -35,
    };
}
