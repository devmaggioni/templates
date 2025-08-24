import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const fastify = Fastify({ logger: true });
const prisma = new PrismaClient();

// Plugins
fastify.register(cors, { origin: "*" });
fastify.register(helmet);

// Schemas Zod
const helloBodySchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
});

const helloIdParamSchema = z.object({
  id: z.string().regex(/^\d+$/, "ID must be a number"),
});

// ROTAS CRUD
// CREATE
fastify.post("/hello", async (request, reply) => {
  try {
    const { message } = helloBodySchema.parse(request.body);
    const hello = await prisma.hello.create({ data: { message } });
    reply.send(hello);
  } catch (err) {
    reply.status(400).send({ error: (err as Error).message });
  }
});

// READ ALL
fastify.get("/hello", async () => {
  return prisma.hello.findMany();
});

// READ ONE
fastify.get("/hello/:id", async (request, reply) => {
  try {
    const { id } = helloIdParamSchema.parse(request.params);
    const hello = await prisma.hello.findUnique({
      where: { id: parseInt(id) },
    });
    if (!hello) return reply.status(404).send({ error: "Not found" });
    return hello;
  } catch (err) {
    reply.status(400).send({ error: (err as Error).message });
  }
});

// UPDATE
fastify.put("/hello/:id", async (request, reply) => {
  try {
    const { id } = helloIdParamSchema.parse(request.params);
    const { message } = helloBodySchema.parse(request.body);
    const updated = await prisma.hello.update({
      where: { id: parseInt(id) },
      data: { message },
    });
    return updated;
  } catch (err) {
    reply.status(400).send({ error: (err as Error).message });
  }
});

// DELETE
fastify.delete("/hello/:id", async (request, reply) => {
  try {
    const { id } = helloIdParamSchema.parse(request.params);
    await prisma.hello.delete({ where: { id: parseInt(id) } });
    return { message: "Deleted successfully" };
  } catch (err) {
    reply.status(404).send({ error: (err as Error).message });
  }
});

// START SERVER
fastify.listen({ port: 3000 }).then(() => {
  console.log("Server running at http://localhost:3000");
});
