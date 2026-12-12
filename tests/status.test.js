import { describe, expect, inject, it } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  it("returns the current database status", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);

    const { database } = body.dependencies;
    expect(database.version).toMatch(/^19\./);
    expect(database.max_connections).toBeGreaterThan(0);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  });
});
