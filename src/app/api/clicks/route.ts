import { connection } from "next/server";
import { profile } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

const linkIds = profile.links.map((link) => link.id);

/** 모든 링크의 현재 클릭 수를 한 번에 돌려줍니다. 예: { counts: { github: 42, blog: 0 } } */
export async function GET() {
  await connection(); // 빌드 때 미리 만들어 두지 않고, 요청마다 DB에서 읽습니다.

  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find({ _id: { $in: linkIds } }).toArray();

    const counts: Record<string, number> = Object.fromEntries(linkIds.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json({ counts });
  } catch (err) {
    console.error("[clicks] 조회 실패", err);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 링크 하나의 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다. 요청 본문: { id: "github" } */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const id = (body as { id?: unknown } | null)?.id;

  // profile.ts에 있는 링크만 허용해서 아무 값이나 DB에 쌓이지 않게 합니다.
  if (typeof id !== "string" || !linkIds.includes(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    const doc = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );

    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("[clicks] 증가 실패", err);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
