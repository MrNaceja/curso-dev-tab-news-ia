import { query } from "../../../../infra/database.js";

export const dynamic = "force-dynamic";

export async function GET() {
  const [version, maxConnections, openedConnections] = await Promise.all([
    query("SHOW server_version;"),
    query("SHOW max_connections;"),
    query({
      text: "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = $1;",
      values: [process.env.POSTGRES_DB],
    }),
  ]);

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: {
        version: version.rows[0].server_version,
        max_connections: Number(maxConnections.rows[0].max_connections),
        opened_connections: openedConnections.rows[0].count,
      },
    },
  });
}
