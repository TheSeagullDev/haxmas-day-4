import { db } from "./index"
import { wishes } from "./schema"
import { eq, desc, sql } from "drizzle-orm"

export function listWishes() {
    return db.select().from(wishes).orderBy(desc(wishes.likes)).all()

}

export function createWish(message: string, person: string) {
    const createdAt = Math.floor(Date.now() / 1000)

    const res = db.insert(wishes).values({
        message,
        person,
        createdAt,
    }).run()

    return { id: Number(res.lastInsertRowid) }
}

export function likeWish(id: number) {
    const res = db.update(wishes).set({likes: sql`${wishes.likes} + 1`}).where(eq(wishes.id, id)).run()

    return { changes: res.changes }
}

export function deleteWish(id: number) {
	const res = db.delete(wishes).where(eq(wishes.id, id)).run();
	return { changes: res.changes };
}