export const logError = (error) => {
    if (__DEV__) {
        console.error("Error", error);
    }
};
