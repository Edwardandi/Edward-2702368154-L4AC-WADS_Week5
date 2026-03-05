import { describe, it, expect } from "vitest";
import request from "supertest";
import { testApiHandler } from "next-test-api-route-handler";

import * as listRoute from "../assignments/route";
import * as itemRoute from "../assignments/[id]/route";
import { prisma } from "@/lib/prisma";

describe("Assignments API", () => {
  it("POST /api/assignments success (201)", async () => {
    await testApiHandler({
      handler: listRoute,
      url: "/api/assignments",
      test: async ({ fetch }) => {
        const res = await fetch({
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            title: "Homework 1",
            course: "WADS",
            status: "todo",
          }),
        });

        expect(res.status).toBe(201);
        const json = await res.json();
        expect(json.data.title).toBe("Homework 1");
        expect(json.data.course).toBe("WADS");
      },
    });
  });

  it("POST /api/assignments error (400 validation)", async () => {
    await testApiHandler({
      handler: listRoute,
      url: "/api/assignments",
      test: async ({ fetch }) => {
        const res = await fetch({
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ course: "WADS" }), // missing title
        });

        expect(res.status).toBe(400);
        const json = await res.json();
        expect(json.error).toBe("Validation error");
      },
    });
  });

  it("GET /api/assignments success (200)", async () => {
    await testApiHandler({
      handler: listRoute,
      url: "/api/assignments",
      test: async ({ fetch }) => {
        const res = await fetch({ method: "GET" });
        expect(res.status).toBe(200);
        const json = await res.json();
        expect(Array.isArray(json.data)).toBe(true);
      },
    });
  });

  it("GET /api/assignments/{id} error (404)", async () => {
    await testApiHandler({
      handler: itemRoute,
      url: "/api/assignments/not-real-id",
      params: { id: "not-real-id" },
      test: async ({ fetch }) => {
        const res = await fetch({ method: "GET" });
        expect(res.status).toBe(404);
      },
    });
  });

  it("PUT /api/assignments/{id} success (200) + error (400)", async () => {
    // create real data directly for test
    const created = await prisma.assignment.create({
      data: { title: "Quiz", course: "OS", status: "todo" },
    });

    // success update
    await testApiHandler({
      handler: itemRoute,
      url: `/api/assignments/${created.id}`,
      params: { id: created.id },
      test: async ({ fetch }) => {
        const res = await fetch({
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ status: "done" }),
        });

        expect(res.status).toBe(200);
        const json = await res.json();
        expect(json.data.status).toBe("done");
      },
    });

    // error update (empty body => schema refine fails)
    await testApiHandler({
      handler: itemRoute,
      url: `/api/assignments/${created.id}`,
      params: { id: created.id },
      test: async ({ fetch }) => {
        const res = await fetch({
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({}),
        });

        expect(res.status).toBe(400);
      },
    });
  });

  it("DELETE /api/assignments/{id} success (200) + error (404)", async () => {
    const created = await prisma.assignment.create({
      data: { title: "Lab", course: "WADS", status: "todo" },
    });

    // success delete
    await testApiHandler({
      handler: itemRoute,
      url: `/api/assignments/${created.id}`,
      params: { id: created.id },
      test: async ({ fetch }) => {
        const res = await fetch({ method: "DELETE" });
        expect(res.status).toBe(200);
      },
    });

    // error delete (already deleted)
    await testApiHandler({
      handler: itemRoute,
      url: `/api/assignments/${created.id}`,
      params: { id: created.id },
      test: async ({ fetch }) => {
        const res = await fetch({ method: "DELETE" });
        expect(res.status).toBe(404);
      },
    });
  });
});
