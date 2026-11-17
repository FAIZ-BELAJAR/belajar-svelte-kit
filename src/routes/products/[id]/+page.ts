import type { RequestEvent } from "@sveltejs/kit";

export async function load(req: RequestEvent){
    const res = await(req.fetch(`/api/products/${req.params.id}.json`))
    const peroduk = await res.json()
    return {
        id: req.params.id??0,
        produckt: peroduk
    }
}