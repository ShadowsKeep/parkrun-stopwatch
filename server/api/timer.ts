import { defineEventHandler, readBody } from "h3";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  if (event.node.req.method === "POST") {
    const body = await readBody(event);
    const { time, date } = body;
    await prisma.timer.create({
      data: { time, date },
    });
    return { success: true };
  }

  if (event.node.req.method === "GET") {
    const records = await prisma.timer.findMany({
      orderBy: { date: "desc" },
    });
    return records;
  }
});
