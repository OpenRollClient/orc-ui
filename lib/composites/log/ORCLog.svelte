<script lang="ts">
  import './log.css'
  interface ILogRow { key: string | number; kind: number | string; text: string; at: number }

  interface Props {
    rows: readonly ILogRow[]
    maxHeight?: string
  }

  let { rows, maxHeight = '16rem' }: Props = $props()

  function clock(at: number): string {
    return new Date(at).toLocaleTimeString()
  }
</script>

<orc-log style:max-height={maxHeight}>
  {#each rows as row (row.key)}
    <orc-log-row data-kind={`${row.kind}`}>
      <span>{row.text}</span>
      <time>{clock(row.at)}</time>
    </orc-log-row>
  {/each}
</orc-log>
