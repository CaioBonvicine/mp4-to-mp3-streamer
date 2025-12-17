import multipart from "@fastify/multipart";
import "dotenv/config";
import Fastify from "fastify";
import { convertRoute } from "./routes/convert";


const server = Fastify({
  logger: true,
});

server.register(multipart);
server.register(convertRoute);

server.get("/health", async () => {
  return { status: "ok" };
});

const PORT = 3333;

server.listen({ port: PORT, host: "0.0.0.0" })
  .then(() => {
    console.log(`Backend running on http://localhost:${PORT}`);
  })
  .catch((err) => {
    server.log.error(err);
    process.exit(1);
  });
