<script lang="ts">
  import type { Produk } from "#lib/type.js";
  import { invalidateAll, refreshAll } from "$app/navigation";
  import { onMount } from "svelte";

    const {data} = $props()

   

    onMount(() => {
        refreshAll()
    })
</script>

    <h1>{data.produckt.id} - {data.produckt.name}</h1>
    <p>{data.produckt.description}</p>
    <p>{data.produckt.price}</p>

    <li> <a href="/products">back to product</a></li>