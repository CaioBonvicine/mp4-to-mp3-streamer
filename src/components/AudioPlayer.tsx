import Slider from "@react-native-community/slider";
import { Pressable, Text, View } from "react-native";
import { homeStyles as styles } from "../styles/homeStyles";

interface Props {
  status: any;
  onPlayPause: () => void;
  onSeek: (val: number) => void;
}

export function AudioPlayer({ status, onPlayPause, onSeek }: Props) {
  return (
    <View style={{ width: '100%', marginTop: 40, padding: 20, backgroundColor: '#f0f0f0', borderRadius: 10 }}>
      <Text style={{ textAlign: 'center', marginBottom: 10, fontWeight: 'bold' }}>MP3 Ready to Play</Text>
      
      <Slider
        style={{ width: '100%', height: 40 }}
        minimumValue={0}
        maximumValue={status.durationMillis || 1}
        value={status.positionMillis || 0}
        onSlidingComplete={onSeek}
        minimumTrackTintColor="#1EB1FC"
        maximumTrackTintColor="#d3d3d3"
      />

      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 10 }}>
        <Pressable onPress={onPlayPause} style={styles.button}>
          <Text style={styles.buttonText}>{status.isPlaying ? "PAUSE" : "PLAY"}</Text>
        </Pressable>
      </View>
    </View>
  );
}