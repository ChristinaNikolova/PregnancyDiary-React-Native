export default function useSwipeable() {
    return {
        overshootRight: false,
        friction: 1,
        rightThreshold: 35,
        dragOffsetFromLeft: 35,
        dragOffsetFromRight: -35,
    };
}
