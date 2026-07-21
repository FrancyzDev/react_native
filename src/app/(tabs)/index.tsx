import { useState } from "react";
import { useAudioPlayer } from 'expo-audio'
import { useVideoPlayer, VideoView } from "expo-video";
import { StyleSheet, View, TouchableOpacity, Text, ScrollView, Animated, Easing } from "react-native";
import { Container } from "@/components/ui/container";
import { useEffect, useRef } from "react";

const MediaScreen = () => {
    const [showVideo, setShowVideo] = useState(false); 
    const [showLoader, setShowLoader] = useState(false);
    const [progress, setProgress] = useState(0);
    
    const audioPlayer = useAudioPlayer(require('../../../assets/audio/audio.mp3'));
    
    const progressAnim = useRef(new Animated.Value(0)).current;
    
    const videoSource = require(`../../../assets/videos/video.mp4`);
    
    const player = useVideoPlayer(videoSource, player => {
        player.loop = true;
    });

    useEffect(() => {
        if (showVideo) {
            player.play();
        }
    }, [showVideo]);


    const handleStartVideo = () => {
        setShowLoader(true);
        setShowVideo(false);
        setProgress(0);
        progressAnim.setValue(0);

        Animated.timing(progressAnim, {
            toValue: 100,
            duration: 3000,
            easing: Easing.linear,    
            useNativeDriver: false,
        }).start(({ finished }) => {
            if (finished) {
                audioPlayer.seekTo(0);
                audioPlayer.play();
                setShowVideo(true);
                setShowLoader(false);
                setProgress(100);
            }
        });

        const updateProgress = progressAnim.addListener(({ value }) => {
            setProgress(value);
        });

        setTimeout(() => {
            progressAnim.removeListener(updateProgress);
        }, 3100);
    };


    return (
        <ScrollView>
            <Container style={{ height: 500, paddingVertical: 15, gap: 2 }}>
                {!showVideo && !showLoader && (
                    <TouchableOpacity 
                        style={[styles.enableButton, { height: '100%' }]} 
                        onPress={handleStartVideo}
                    >
                        <Text style={styles.enableButtonText}>Show video</Text>
                    </TouchableOpacity>
                )}

                {showLoader && !showVideo && (
                    <View style={styles.loaderContainer}>
                        <View style={styles.progressBarBackground}>
                            <Animated.View 
                                style={[
                                    styles.progressBarFill, 
                                    { 
                                        width: progressAnim.interpolate({
                                            inputRange: [0, 100],
                                            outputRange: ['0%', '100%']
                                        })
                                    }
                                ]} 
                            />
                        </View>
                        <Text style={styles.progressText}>
                            Downloading {Math.round(progress)}%
                        </Text>
                    </View>
                )}

                {showVideo && (
                    <View style={styles.videoContainer}>
                        <VideoView style={styles.video} player={player} allowsPictureInPicture />
                    </View>
                )}
            </Container>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    video: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        borderRadius: 8,
    },
    videoContainer: {
        width: '100%',
        height: '90%',
        position: 'relative',
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#000',
    },
    enableButton: {
        backgroundColor: '#2196F3',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    enableButtonText: {
        fontSize: 24,
        color: 'white',
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    progressBarBackground: {
        width: '80%',
        height: 20,
        backgroundColor: '#e0e0e0',
        borderRadius: 10,
        overflow: 'hidden',
        marginBottom: 15,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#4CAF50',
        borderRadius: 10,
    },
    progressText: {
        fontSize: 18,
        color: '#333',
        fontWeight: '600',
    },
    closeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    closeButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    nextButton: {
        backgroundColor: '#91345b',
        borderRadius: 8,
        justifyContent: 'center',
        paddingVertical: 10,
    },
    nextButtonText: {
        textAlign: 'center',
        fontSize: 16,
        color: 'white',
        textTransform: "uppercase",
        fontWeight: 'bold',
    },
});

export default MediaScreen;