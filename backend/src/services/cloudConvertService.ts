import axios from "axios";
import FormData from "form-data";
import fs from "fs";

const API_URL = "https://api.cloudconvert.com/v2";
const API_KEY = process.env.CLOUDCONVERT_API_KEY;

if (!API_KEY) {
  throw new Error("CLOUDCONVERT_API_KEY is missing in .env file");
}

export async function convertMp4ToMp3(inputPath: string): Promise<string> {
  const jobRes = await axios.post(
    `${API_URL}/jobs`,
    {
      tasks: {
        "import-1": { operation: "import/upload" },
        "convert-1": {
          operation: "convert",
          input: "import-1",
          input_format: "mp4",
          output_format: "mp3",
        },
        "export-1": {
          operation: "export/url",
          input: "convert-1",
        },
      },
    },
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );

  const job = jobRes.data.data;
  const uploadTask = job.tasks.find((t: any) => t.operation === "import/upload");

  const form = new FormData();
  const parameters = uploadTask.result.form.parameters;
  for (const key in parameters) {
    form.append(key, parameters[key]);
  }

  form.append("file", fs.createReadStream(inputPath));

  await axios.post(uploadTask.result.form.url, form, {
    headers: form.getHeaders(),
  });

  let finished;
  let attempts = 0;
  const maxAttempts = 30; 

  do {
    await new Promise((r) => setTimeout(r, 2000));
    const status = await axios.get(`${API_URL}/jobs/${job.id}`, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
    finished = status.data.data;
    attempts++;
    
    if (finished.status === 'error' || attempts >= maxAttempts) {
        throw new Error(`CloudConvert error or timeout: ${JSON.stringify(finished.tasks)}`);
    }
  } while (finished.status !== "finished");

  const exportTask = finished.tasks.find((t: any) => t.operation === "export/url");
  return exportTask.result.files[0].url;
}