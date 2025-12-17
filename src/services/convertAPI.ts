const API_URL = "http://192.168.0.10:3333";

export async function convertMp4ToMp3(mp4Uri: string): Promise<string> {
  const formData = new FormData();
  formData.append("file", {
    uri: mp4Uri,
    name: "video.mp4",
    type: "video/mp4",
  } as any);

  const response = await fetch(`${API_URL}/convert`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) throw new Error("Conversion failed");

  const { url } = await response.json();
  
  return url;
}