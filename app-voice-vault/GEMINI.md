# Gemini Memory

## Repository Overview
- **Name**: app-voice-vault
- **Tech Stack**: React Native, Expo, TypeScript.
- **State**: Prototype with recording, playback, and deletion capabilities.

## Context & Learnings
- **Audio Handling**: Uses `expo-audio` for recording and playback (migrated from `expo-av`, removed in Expo SDK 55).
- **State Management**: Local component state (`useState`).
- **Issues**:
  - No persistence (recordings are lost on app reload).
  - Tests mock `expo-audio` (`useAudioRecorder`, `createAudioPlayer`, `requestRecordingPermissionsAsync`).
  - Jest with `pnpm` and `react-native` requires careful `transformIgnorePatterns` configuration.

## Updates
- [2024-05-23] Initial audit performed. Standardized repo, added tests (Jest + Testing Library), implemented "Delete Recording" feature. Added Semantic Release to CI.
