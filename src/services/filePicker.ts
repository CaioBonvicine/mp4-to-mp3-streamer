import * as DocumentPicker from "expo-document-picker";

export async function pickMp4File(): Promise<{
  name: string;
  uri: string;
} | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: "video/*",
    multiple: false,
  });

  if (result.canceled) return null;

  const asset = result.assets[0];

  return {
    name: asset.name,
    uri: asset.uri,
  };
}
