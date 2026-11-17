<script lang="ts">
  import { invalidate } from '$app/navigation';
  import { onMount } from 'svelte';

    let {data, children} = $props()

    onMount(() => {
        invalidate("/product/")
    })
</script>

<h2>{data.date}</h2>

{@render children()}