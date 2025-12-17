import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";
import { AudioPlayer } from "../components/AudioPlayer";
import { useAudioPlayer } from "../hooks/useAudioPlayer";
import { convertMp4ToMp3 } from "../services/convertAPI";
import { pickMp4File } from "../services/filePicker";
import { homeStyles as styles } from "../styles/homeStyles";

export default function HomeScreen() {
  const [processing, setProcessing] = useState(false);
  const { sound, status, loadAudio, togglePlayPause, seekTo } = useAudioPlayer();

  async function handleSelectFile() {
    try {
      setProcessing(true);
      const file = await pickMp4File();
      if (!file) return;

      const mp3Url = await convertMp4ToMp3(file.uri);
      await loadAudio(mp3Url);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to process audio");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MP4 → MP3 Player</Text>
      
      <Pressable 
        style={[styles.button, processing && styles.disabled]} 
        onPress={handleSelectFile} 
        disabled={processing}
      >
        {processing ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>Select & Convert</Text>}
      </Pressable>

      {sound && status && (
        <AudioPlayer 
          status={status} 
          onPlayPause={togglePlayPause} 
          onSeek={seekTo} 
        />
      )}
    </View>
  );
}