import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assignmentCreateSchema } from "@/lib/validation";

/**
 * @swagger
 * /api/assignments:
 *   get:
 *     summary: Get list of assignments
 *     tags: [Assignments]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [todo, doing, done] }
 *         description: Filter by status
 *     responses:
 *       200:
 *         description: OK
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || undefined;

  const where = status ? { status } : undefined;

  const data = await prisma.assignment.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ data }, { status: 200 });
}

/**
 * @swagger
 * /api/assignments:
 *   post:
 *     summary: Create a new assignment
 *     tags: [Assignments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, course]
 *             properties:
 *               title: { type: string }
 *               course: { type: string }
 *               description: { type: string }
 *               dueDate: { type: string, format: date-time }
 *               status: { type: string, enum: [todo, doing, done] }
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error }
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = assignmentCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation error", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { title, course, description, dueDate, status } = parsed.data;

  const created = await prisma.assignment.create({
    data: {
      title,
      course,
      description: description ?? null,
      dueDate: dueDate ? new Date(dueDate) : null,
      status: status ?? "todo",
    },
  });

  return NextResponse.json({ data: created }, { status: 201 });
}
