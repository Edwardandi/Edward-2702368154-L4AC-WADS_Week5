import { createSwaggerSpec } from "next-swagger-doc";

export function getSwaggerSpec() {
  return createSwaggerSpec({
    apiFolder: "src/app/api",
    definition: {
      openapi: "3.0.0",
      info: {
        title: "Rudi Assignment Log Book API",
        version: "1.0.0",
      },
      tags: [{ name: "Assignments" }],
    },
  });
}
