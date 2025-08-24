import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const app = express();
const prisma = new PrismaClient();

app.use(cors()); // libera CORS para qualquer origem
app.use(helmet());
app.use(express.json());

// Schemas Zod
const helloBodySchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
});

const helloIdParamSchema = z.object({
  id: z.string().regex(/^\d+$/, "ID must be a number"),
});

// CREATE
app.post("/hello", async (req: Request, res: Response) => {
  try {
    const { message } = helloBodySchema.parse(req.body);
    const hello = await prisma.hello.create({ data: { message } });
    res.json(hello);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// READ ALL
app.get("/hello", async (_req: Request, res: Response) => {
  const hellos = await prisma.hello.findMany();
  res.json(hellos);
});

// READ ONE
app.get("/hello/:id", async (req: Request, res: Response) => {
  try {
    const { id } = helloIdParamSchema.parse(req.params);
    const hello = await prisma.hello.findUnique({
      where: { id: parseInt(id) },
    });
    if (!hello) return res.status(404).json({ error: "Not found" });
    res.json(hello);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// UPDATE
app.put("/hello/:id", async (req: Request, res: Response) => {
  try {
    const { id } = helloIdParamSchema.parse(req.params);
    const { message } = helloBodySchema.parse(req.body);
    const updated = await prisma.hello.update({
      where: { id: parseInt(id) },
      data: { message },
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// DELETE
app.delete("/hello/:id", async (req: Request, res: Response) => {
  try {
    const { id } = helloIdParamSchema.parse(req.params);
    await prisma.hello.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(404).json({ error: (err as Error).message });
  }
});

// START SERVER
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
