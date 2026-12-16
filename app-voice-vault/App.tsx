import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, FlatList } from 'react-native';
import {
  createAudioPlayer,
  requestRecordingPermissionsAsync,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
  type AudioPlayer,
} from 'expo-audio';

export default function App() {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const [recording, setRecording] = useState(false);
  const [recordings, setRecordings] = useState<{ sound: AudioPlayer | null, duration: string, file: string }[]>([]);
  const [message, setMessage] = useState('');

  // Ref to keep track of recordings for cleanup on unmount
  const recordingsRef = useRef(recordings);
  recordingsRef.current = recordings;

  // Cleanup sounds when component unmounts
  useEffect(() => {
    return () => {
      if (recordingsRef.current) {
        recordingsRef.current.forEach((rec) => {
            if (rec.sound) {
                try {
                    rec.sound.remove();
                } catch (e) {
                    console.log('Error unloading sound', e);
                }
            }
        });
      }
    };
  }, []);

  /**
   * Starts recording audio.
   */
  async function startRecording() {
    try {
      const permission = await requestRecordingPermissionsAsync();
      if (permission.granted) {
        await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
        await recorder.prepareToRecordAsync();
        recorder.record();
        setRecording(true);
        setMessage('Recording...');
      } else {
        setMessage('Please grant permission to app to access microphone');
      }
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  }

  /**
   * Stops the current recording and saves it.
   */
  async function stopRecording() {
    if (!recording) return;
    setRecording(false);
    try {
        // Read the duration before stopping, while the recorder still reports it.
        const { durationMillis } = recorder.getStatus();
        await recorder.stop();
        const uri = recorder.uri;
        setMessage('Stopped recording');
        if (uri) {
        const sound = createAudioPlayer(uri);
        const duration = getDurationFormatted(durationMillis || 0);
        setRecordings([...recordings, { sound, duration, file: uri }]);
        Alert.alert("Saved", "Voice note saved! [Ad: Cloud Storage]");
        }
    } catch (error) {
        console.error('Failed to stop recording', error);
    }
  }

  /**
   * Formats milliseconds into MM:SS string.
   * @param millis Duration in milliseconds
   */
  function getDurationFormatted(millis: number) {
    // Round to whole seconds first so 59.6s becomes 1:00 instead of 0:60.
    const totalSeconds = Number.isFinite(millis) && millis > 0 ? Math.round(millis / 1000) : 0;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  /**
   * Plays a recording from the beginning.
   * @param sound Player of the recording
   */
  async function replay(sound: AudioPlayer) {
      await sound.seekTo(0);
      sound.play();
  }

  /**
   * Deletes a recording at the specified index.
   * @param index Index of the recording to delete
   */
  async function deleteRecording(index: number) {
      const recordingToDelete = recordings[index];
      if (recordingToDelete.sound) {
          try {
            recordingToDelete.sound.remove();
          } catch (error) {
              console.error("Error unloading sound during delete:", error);
          }
      }
      const updatedRecordings = [...recordings];
      updatedRecordings.splice(index, 1);
      setRecordings(updatedRecordings);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice Vault 🎙️</Text>
      <Text style={styles.msg}>{message}</Text>

      <TouchableOpacity
        style={[styles.recordBtn, recording ? styles.recording : null]}
        onPress={recording ? stopRecording : startRecording}
      >
        <Text style={styles.recordBtnText}>{recording ? 'STOP' : 'RECORD'}</Text>
      </TouchableOpacity>

      <FlatList
        data={recordings}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <Text style={styles.fill}>Note #{index + 1} ({item.duration})</Text>
            <View style={styles.actions}>
                <TouchableOpacity style={styles.playBtn} onPress={() => item.sound && replay(item.sound)}>
                <Text style={styles.btnText}>Play</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteRecording(index)}>
                <Text style={styles.btnText}>Delete</Text>
                </TouchableOpacity>
            </View>
          </View>
        )}
        style={styles.list}
      />

      <View style={styles.ad}>
        <Text>[Ad: Speech to Text App]</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eceff1', alignItems: 'center', justifyContent: 'center', paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10, color: '#37474f' },
  msg: { marginBottom: 30, color: '#e53935' },
  recordBtn: { width: 150, height: 150, borderRadius: 75, backgroundColor: '#f44336', alignItems: 'center', justifyContent: 'center', marginBottom: 30, elevation: 5 },
  recording: { backgroundColor: '#b71c1c' },
  recordBtnText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  list: { width: '90%' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, backgroundColor: '#fff', borderRadius: 10, marginBottom: 10 },
  fill: { flex: 1, fontSize: 16 },
  actions: { flexDirection: 'row' },
  playBtn: { paddingVertical: 10, paddingHorizontal: 20, backgroundColor: '#607d8b', borderRadius: 5, marginRight: 10 },
  deleteBtn: { paddingVertical: 10, paddingHorizontal: 20, backgroundColor: '#e53935', borderRadius: 5 },
  btnText: { color: '#fff' },
  ad: { width: '100%', padding: 15, backgroundColor: '#cfd8dc', alignItems: 'center', marginTop: 10 }
});
