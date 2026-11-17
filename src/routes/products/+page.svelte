<script lang="ts">
    let {data} = $props()
</script>

<ul>
    {#each data.barang as b}
        <li>
            <a href="/products/{b}">{b}</a>
        </li>
    {/each}

    
</ul>