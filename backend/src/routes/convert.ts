import { FastifyInstance } from "fastify";
import fs from "fs";
import path from "path";
import { pipeline } from "stream/promises";
import { convertMp4ToMp3 } from "../services/cloudConvertService";

const tmpDir = path.join(process.cwd(), "tmp");
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir, { recursive: true });
}

export async function convertRoute(server: FastifyInstance) {
  server.post("/convert", async (req, reply) => {
    const data = await req.file();

    if (!data) {
      return reply.status(400).send({ error: "No file received" });
    }

    if (data.mimetype !== 'video/mp4' && !data.filename.endsWith('.mp4')) {
        return reply.status(400).send({ error: "Please upload an MP4 file" });
    }

    const inputPath = path.join(tmpDir, `${Date.now()}-${data.filename}`);

    try {
      await pipeline(data.file, fs.createWriteStream(inputPath));
      const mp3Url = await convertMp4ToMp3(inputPath);

      return { status: "success", url: mp3Url };
    } catch (error) {
      req.log.error(error);
      return reply.status(500).send({ error: "Conversion failed" });
    } finally {
      if (fs.existsSync(inputPath)) {
        fs.unlinkSync(inputPath);
      }
    }
  });
}