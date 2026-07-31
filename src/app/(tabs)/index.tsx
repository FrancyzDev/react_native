import { Container } from "@/components/ui/container";
import { useState, useEffect } from "react";
import { useVideoPlayer, VideoView } from "expo-video";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Image,
  View,
  StyleSheet,
  Text,
  useWindowDimensions,
  TouchableOpacity,
  ScrollView,
  Modal,
  StatusBar,
} from "react-native";

interface Video {
  id: number;
  title: string;
  date: string;
  thumbnail: string;
  source: any;
}

const videoData: Video[] = [
  {
    id: 1,
    title: "This cat going to me",
    date: "24.07.2026",
    thumbnail: "https://media.istockphoto.com/id/2158898087/video/feeding-problem-in-animals.jpg?b=1&s=640x640&k=20&c=_c_DIitqRoK6-cUZBBOycWpTgfPzV1PnqP3eFFYIyKc=",
    source: require("../../../assets/videos/video1.mp4"),
  },
  {
    id: 2,
    title: "Funny cat wanna eat",
    date: "22.07.2026",
    thumbnail: "https://media.istockphoto.com/id/1368836891/video/hungry-cat.jpg?b=1&s=640x640&k=20&c=idzZszuQ5AWRkllSHGGNvPvyZL1M4gmeID87THVwkf4=",
    source: require("../../../assets/videos/video2.mp4"),
  },
  {
    id: 3,
    title: "Cute cat playing",
    date: "23.07.2026",
    thumbnail: "https://media.istockphoto.com/id/2025429215/uk/%D0%B2%D1%96%D0%B4%D0%B5%D0%BE/%D0%B6%D1%96%D0%BD%D0%BA%D0%B0-%D1%8F%D0%BA%D0%B0-%D0%B2%D0%B8%D0%BA%D0%BE%D1%80%D0%B8%D1%81%D1%82%D0%BE%D0%B2%D1%83%D1%94-%D0%BA%D0%BE%D1%82%D1%8F%D1%87%D1%83-%D1%96%D0%B3%D1%80%D0%B0%D1%88%D0%BA%D1%83-%D0%B3%D1%80%D0%B0%D1%94-%D0%B7%D1%96-%D1%81%D0%B2%D0%BE%D1%97%D0%BC-%D1%88%D0%BE%D1%82%D0%BB%D0%B0%D0%BD%D0%B4%D1%81%D1%8C%D0%BA%D0%B8%D0%BC-%D0%B2%D0%B8%D1%81%D0%BB%D0%BE%D0%B2%D1%83%D1%85%D0%B8%D0%BC-%D0%BA%D0%BE%D1%82%D0%BE%D0%BC-%D0%BD%D0%B0-%D0%BF%D1%96%D0%B4%D0%BB%D0%BE%D0%B7%D1%96.jpg?s=640x640&k=20&c=k-sJwuCToiQKRihJXEsoHM9EhZcrk6-RztiLnP13DFo=",
    source: require("../../../assets/videos/video3.mp4"),
  },
  {
    id: 4,
    title: "Friendly family",
    date: "15.07.2026",
    thumbnail: "https://media.istockphoto.com/id/1980569579/uk/%D0%B2%D1%96%D0%B4%D0%B5%D0%BE/%D0%BA%D1%96%D1%82-%D1%96-%D1%81%D0%BE%D0%B1%D0%B0%D0%BA%D0%B0-%D0%BB%D0%B5%D0%B6%D0%B0%D1%82%D1%8C-%D1%80%D0%B0%D0%B7%D0%BE%D0%BC-%D0%BD%D0%B0-%D0%BB%D1%96%D0%B6%D0%BA%D1%83-%D0%B4%D0%BE%D0%BC%D0%B0%D1%88%D0%BD%D1%96-%D1%82%D0%B2%D0%B0%D1%80%D0%B8%D0%BD%D0%B8-%D1%81%D0%BF%D0%BB%D1%8F%D1%82%D1%8C-%D0%BD%D0%B0-%D0%B7%D0%B0%D1%82%D0%B8%D1%88%D0%BD%D0%BE%D0%BC%D1%83-%D0%BF%D0%BB%D0%B5%D0%B4%D1%96-%D0%B4%D0%BE%D0%B3%D0%BB%D1%8F%D0%B4-%D0%B7%D0%B0.jpg?s=640x640&k=20&c=MrqUk7Fz8-IexXM6TPRsOovT3a0YyPoV9temJSGVt4k=",
    source: require("../../../assets/videos/video4.mp4"),
  },
];

const VideoCard = ({ video, onPress }: { video: Video; onPress: () => void }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={{ uri: video.thumbnail }} style={styles.thumbnail} />
      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle}>
          {video.title}
        </Text>
        <Text style={styles.cardDate}>{video.date}</Text>
      </View>
    </TouchableOpacity>
  );
};

const VideoPlayerModal = ({ 
  visible, 
  video, 
  onClose 
}: { 
  visible: boolean; 
  video: Video; 
  onClose: () => void;
}) => {
  const player = useVideoPlayer(video.source, (player) => {
    player.loop = true;
    player.play();
  });

  const { width, height } = useWindowDimensions();
  const isWide = width > height;

  useEffect(() => {
    if (!visible) {
      player.pause();
    }
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent={false}
      animationType="slide"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.playerWrapper}>
          {!isWide && (
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>Close Video</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle} numberOfLines={1}>
                {video.title}
              </Text>
            </View>
          )}

          <VideoView
            style={[
              styles.modalVideo,
              isWide && styles.fullscreenVideo,
            ]}
            player={player}
            allowsPictureInPicture
            contentFit="contain"
          />

          {!isWide && (
            <View style={styles.modalInfo}>
              <Text style={styles.modalVideoTitle}>{video.title}</Text>
              <Text style={styles.modalVideoDate}>{video.date}</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const DimensionScreen = () => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openVideo = (video: Video) => {
    setSelectedVideo(video);
    setModalVisible(true);
  };

  const closeVideo = () => {
    setModalVisible(false);
    setSelectedVideo(null);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <StatusBar barStyle="dark-content" />

      <ScrollView>
        <Container style={{ paddingHorizontal: 0 }}>
          <View style={styles.youtubeHeader}>
            <Text style={styles.youtubeHeaderTitle}>Cat YouTube</Text>
          </View>

          <View style={styles.videoList}>
            {videoData.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onPress={() => openVideo(video)}
              />
            ))}
          </View>
        </Container>
      </ScrollView>

      {selectedVideo && (
        <VideoPlayerModal
          visible={modalVisible}
          video={selectedVideo}
          onClose={closeVideo}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  youtubeHeader: {
    backgroundColor: "#ff0000",
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  youtubeHeaderTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  videoList: {
    paddingVertical: 8,
  },

  card: {
    backgroundColor: "white",
    marginVertical: 8,
    width: "100%",
  },
  thumbnail: {
    width: "100%",
    height: 230,
    backgroundColor: "#ddd",
  },
  cardInfo: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  cardDate: {
    fontSize: 12,
    color: "#666",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "black",
  },
  playerWrapper: {
    flex: 1,
    backgroundColor: "black",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.8)",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  closeButton: {
    marginRight: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#ff0000",
    borderRadius: 6,
  },
  closeButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  modalTitle: {
    color: "white",
    fontSize: 16,
    flex: 1,
  },
  modalVideo: {
    width: "100%",
    height: "50%",
    backgroundColor: "black",
  },
  fullscreenVideo: {
    flex: 1,
    height: "100%",
  },
  modalInfo: {
    padding: 16,
    backgroundColor: "#1a1a1a",
    flex: 1,
  },
  modalVideoTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  modalVideoDate: {
    color: "#999",
    fontSize: 14,
  },
});

export default DimensionScreen;