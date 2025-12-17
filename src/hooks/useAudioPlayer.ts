import { Audio } from "expo-av";
import { useEffect, useState } from "react";

export function useAudioPlayer() {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    return sound ? () => { sound.unloadAsync(); } : undefined;
  }, [sound]);

  const onPlaybackStatusUpdate = (newStatus: any) => {
    setStatus(newStatus);
  };

  async function loadAudio(uri: string) {
    if (sound) await sound.unloadAsync();
    
    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri },
      { shouldPlay: true },
      onPlaybackStatusUpdate
    );
    setSound(newSound);
  }

  async function togglePlayPause() {
    if (!sound) return;
    status.isPlaying ? await sound.pauseAsync() : await sound.playAsync();
  }

  async function seekTo(value: number) {
    if (sound && status.durationMillis) {
      await sound.setPositionAsync(value);
    }
  }

  return { sound, status, loadAudio, togglePlayPause, seekTo };
}