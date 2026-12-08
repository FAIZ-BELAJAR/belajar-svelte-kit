import type { LoadEvent, RequestEvent } from "@sveltejs/kit";

export async function load(req: RequestEvent, e: LoadEvent){
   const parentData = await e.parent();
    return {
        cookies: req.cookies,
        nim: parentData.nim
    }
}