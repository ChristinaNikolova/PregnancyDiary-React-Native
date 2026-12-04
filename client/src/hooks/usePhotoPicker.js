import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Alert } from "react-native";

export default function usePhotoPicker({ onChange }) {
    const [isPicking, setIsPicking] = useState(false);

    const chooseFromGalleryHandler = async () => {
        setIsPicking(true);

        try {
            const permissionResult =
                await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permissionResult.granted) {
                Alert.alert("Permission required", "Access to your photos is required.");
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ["images"],
                allowsEditing: false,
                aspect: [1, 1],
                quality: 1,
            });

            if (!result.canceled) {
                onChange(result.assets[0].uri);
            }
        } finally {
            setIsPicking(false);
        }
    };

    const takePhotoHandler = async () => {
        setIsPicking(true);

        try {
            const permissionResult =
                await ImagePicker.requestCameraPermissionsAsync();

            if (!permissionResult.granted) {
                Alert.alert("Permission required", "Camera access is required.");
                return;
            }

            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ["images"],
                allowsEditing: false,
                aspect: [1, 1],
                quality: 1,
            });

            if (!result.canceled) {
                onChange(result.assets[0].uri);
            }
        } finally {
            setIsPicking(false);
        }
    };

    const showPickerOptions = () => {
        Alert.alert("Select a photo", "Choose an option:", [
            { text: "Gallery", onPress: chooseFromGalleryHandler },
            { text: "Camera", onPress: takePhotoHandler },
            { text: "Cancel", style: "cancel" },
        ]);
    };

    return { showPickerOptions, isPicking };
}