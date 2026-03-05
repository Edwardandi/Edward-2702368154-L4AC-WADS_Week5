import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assignmentUpdateSchema } from "@/lib/validation";

/**
 * @swagger
 * /api/assignments/{id}:
 *   get:
 *     summary: Get assignment detail
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: OK }
 *       404: { description: Not found }
 */
export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const found = await prisma.assignment.findUnique({
    where: { id: params.id },
  });

  if (!found) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ data: found }, { status: 200 });
}

/**
 * @swagger
 * /api/assignments/{id}:
 *   put:
 *     summary: Update assignment (replace/partial allowed here)
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               course: { type: string }
 *               description: { type: string }
 *               dueDate: { type: string, format: date-time }
 *               status: { type: string, enum: [todo, doing, done] }
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Validation error }
 *       404: { description: Not found }
 */
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = assignmentUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation error", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const existing = await prisma.assignment.findUnique({
    where: { id: params.id },
  });

  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updated = await prisma.assignment.update({
    where: { id: params.id },
    data: {
      ...parsed.data,
      dueDate: parsed.data.dueDate ? new Date(parsed.data.dueDate) : undefined,
    },
  });

  return NextResponse.json({ data: updated }, { status: 200 });
}

/**
 * @swagger
 * /api/assignments/{id}:
 *   delete:
 *     summary: Delete assignment
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Deleted }
 *       404: { description: Not found }
 */
export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const existing = await prisma.assignment.findUnique({
    where: { id: params.id },
  });

  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.assignment.delete({ where: { id: params.id } });

  return NextResponse.json({ message: "Deleted" }, { status: 200 });
}

