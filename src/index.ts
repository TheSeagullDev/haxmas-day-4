import { Hono } from 'hono'
import { createWish, listWishes, likeWish, deleteWish } from './db/queries'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hi there! Send a GET to /api/wishes to get all wishes. Send a POST to /api/wishes with a message and person to create a wish. Send a PATCH to /api/wishes/{id}/like to like a wish. Send a DELETE to /api/wishes/{id} to delete a wish. Happy holidays!')
})

app.get("/api/wishes", (c) => c.json(listWishes()));

app.post("/api/wishes", async (c) => {
	const body = await c.req.json().catch(() => null);
	const message = (body?.message ?? "").toString().trim();
	if (!message) return c.json({ error: "message is required" }, 400);
  const person = (body?.person ?? "").toString().trim();
  if (!person) return c.json({ error: "person is required" }, 400);

	return c.json(createWish(message, person), 201);
});

app.patch("/api/wishes/:id/like", (c) => {
	const id = Number(c.req.param("id"));
	if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

	const res = likeWish(id);
	if (res.changes === 0) return c.json({ error: "not found" }, 404);

	return c.json({ ok: true });
});

app.delete("/api/wishes/:id", (c) => {
	const id = Number(c.req.param("id"));
	if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

	const res = deleteWish(id);
	if (res.changes === 0) return c.json({ error: "not found" }, 404);

	return c.json({ ok: true });
});

const port = Number(process.env.PORT) || 3000;

export default {
	port,
	fetch: app.fetch,
};