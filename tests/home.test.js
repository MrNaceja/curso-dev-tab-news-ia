import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("home", () => {
  test("returns 200 and shows the current title", async () => {
    const response = await fetch(baseUrl);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain(
      "Esta página atualmente encontra-se em construção no curso.dev trilha de IA.",
    );
  });

  test("returns 404 for a nonexistent route", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
