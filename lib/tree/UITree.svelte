<script lang="ts">
  import type { Snippet } from 'svelte'

  interface IVector2<T=number> {x:T;y:T}

  import type { IUiTreeCameraTransition } from './camera'
  import type { IUiTreeFocusRequest, IUiTreeLayoutOptions, IUiTreeNode, IUiTreeNodeControl, IUiTreeNodeGroup, IUiTreePlace, IUiTreeWords } from './types'

  import { onDestroy, tick, untrack } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { EUiButtonDensity, EUiButtonFlags, EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'

  import { createTreeCamera, treeCanvasPoint, treeMidpoint } from './camera'
  import { attachTreeCameraGestures } from './camera-gestures'
  import { layoutTree, layoutTreeBranches, treeChain, treeGap, treeGroupOutline, treeLinkKey, treeLinkKind, treeLinks, treeRings, UI_TREE_HUB } from './layout'
  import { EUiTreeGroupFlags, EUiTreeLayoutFlags, EUiTreeLinkKind, EUiTreePresentation, EUiTreeSide, EUiTreeState } from './types'
  import UITreeNode from './UITreeNode.svelte'
  import './tree.css'
  import './tree-branches.css'

  interface ITreeConnectorSegmentOptions {
    curve: string
    joint: IVector2<number> | undefined
  }

  interface Props {
    nodes: readonly IUiTreeNode[]
    /** The slug of the selected card; empty for none. Pressing a node sets it and calls `onSelect`, also for the card that is already selected. */
    selected?: string
    onSelect?: (slug: string, anchor: HTMLButtonElement) => void
    /** The centre of the tree: a figure or a name plate. It fills a disc that no node enters. */
    hub: Snippet
    tools?: Snippet | undefined
    nodeArt?: Snippet<[IUiTreeNode]> | undefined
    nodeControl?: IUiTreeNodeControl | undefined
    /** The accessible name of the whole tree. */
    label: string
    words: IUiTreeWords
    /** 1 gives each branch its own hue. */
    tint?: number
    showRootCaptions?: number
    layout?: IUiTreeLayoutOptions
    presentation?: number
    viewportGestures?: boolean
    groups?: readonly IUiTreeNodeGroup[]
    frameNodes?: readonly string[] | undefined
    focusRequest?: IUiTreeFocusRequest | undefined
  }

  let {
    nodes,
    selected = $bindable(''),
    onSelect,
    hub,
    tools,
    nodeArt,
    nodeControl,
    label,
    words,
    tint = 0,
    showRootCaptions = 1,
    layout = {},
    presentation = EUiTreePresentation.Cards,
    viewportGestures = false,
    groups = [],
    frameNodes,
    focusRequest,
  }: Props = $props()

  const id = $props.id()
  const pannable = $derived(viewportGestures && presentation !== EUiTreePresentation.Categories)
  const fillViewport = $derived(pannable && Flags.has(layout.flags ?? EUiTreeLayoutFlags.None, EUiTreeLayoutFlags.FillViewport))
  const cardHub = $derived(Flags.has(layout.flags ?? EUiTreeLayoutFlags.None, EUiTreeLayoutFlags.CardHub))
  const ZOOM_MIN = 0.4
  const ZOOM_MAX = 3
  const ZOOM_STEP = 0.25
  const CENTRE = 50
  const TOOLS_ROOM = 40
  const FOCUS_WIDTH_PADDING = 16
  const FOCUS_HEIGHT_PADDING = 10
  const FOCUS_DEFAULT_ZOOM = 1.15
  const DIRECT_POSITION: IUiTreeCameraTransition = { duration: 0 }

  let zoom = $state(1)
  let viewport = $state<HTMLElement | null | undefined>(undefined)
  let stage = $state<HTMLElement>()
  let groupSize = $state({ width: 0, height: 0, radius: 0 })
  const hasGroups = $derived(groups.length > 0)

  const branchMap = $derived(layout.branches === undefined ? undefined : layoutTreeBranches(nodes, layout.branches))
  const places = $derived(branchMap?.places ?? layoutTree(nodes, layout))
  const hubX = $derived(branchMap?.hubX ?? CENTRE)
  const hubY = $derived(branchMap?.hubY ?? CENTRE)
  const frameKey = $derived(branchMap === undefined ? '' : branchMap.width + '/' + branchMap.height)
  const links = $derived(treeLinks(nodes))
  const rings = $derived(layout.region === undefined && branchMap === undefined ? treeRings(places) : [])
  const gap = $derived(fillViewport || presentation === EUiTreePresentation.Categories ? 0 : treeGap(places))
  const span = $derived(fillViewport || presentation === EUiTreePresentation.Categories || gap === 0 ? 1 : 100 / gap)
  const hubRadius = $derived((layout.hub ?? UI_TREE_HUB) * CENTRE)
  const groupedKeys = $derived(new Set(groups.flatMap(group => group.members)))
  const routedNodes = $derived(new Set(groups.filter(group => group.parent !== undefined).flatMap(group => [...group.members, ...(group.children ?? [])])))
  const ungrouped = $derived(places.filter(place => !groupedKeys.has(place.slug)))
  const clusters = $derived.by(() =>
    groups.flatMap(group => {
      const members = new Set(group.members)
      const nodes = places.filter(place => members.has(place.slug))
      if (nodes.length === 0) return []
      const grid = Flags.has(group.flags, EUiTreeGroupFlags.Grid)
      const horizontal = grid || Flags.has(group.flags, EUiTreeGroupFlags.Horizontal)
      const minX = Math.min(...nodes.map(node => node.x))
      const maxX = Math.max(...nodes.map(node => node.x))
      const minY = Math.min(...nodes.map(node => node.y))
      const maxY = Math.max(...nodes.map(node => node.y))
      const { width, height, radius } = groupSize
      const outline = horizontal
        ? treeGroupOutline(
            nodes.map(node => ({ ...node, x: node.y, y: node.x })),
            height,
            width,
            radius,
          )
        : treeGroupOutline(nodes, width, height, radius)
      return [
        {
          group,
          nodes,
          horizontal,
          grid,
          bounds: { minX, minY, maxX, maxY },
          labelX: horizontal ? (minX + maxX) / 2 : minX,
          labelY: horizontal ? maxY : (minY + maxY) / 2,
          outline,
        },
      ]
    }),
  )
  const chain = $derived(selected === '' ? new Set<string>() : treeChain(nodes, selected))
  const nodeBySlug = $derived(new Map(nodes.map(node => [node.slug, node])))
  const placeBySlug = $derived(new Map(places.map(place => [place.slug, place])))
  const focusBounds = $derived.by(() => {
    if (branchMap === undefined || frameNodes === undefined) return undefined
    const targets = frameNodes.flatMap(slug => {
      const place = placeBySlug.get(slug)
      return place === undefined ? [] : [place]
    })
    if (targets.length === 0) return undefined
    const minX = Math.min(...targets.map(place => place.x))
    const maxX = Math.max(...targets.map(place => place.x))
    const minY = Math.min(...targets.map(place => place.y))
    const maxY = Math.max(...targets.map(place => place.y))
    return { x: (minX + maxX) / 2, y: (minY + maxY) / 2, width: maxX - minX, height: maxY - minY }
  })

  interface ISegment {
    key: string
    curve: string
    kind: number
    branch: number
    onPath: number
    joint: IVector2<number> | undefined
  }

  function branchTone(place: IUiTreePlace): number {
    return branchMap === undefined ? place.branch % 6 : place.branch
  }

  function segmentBetween(from: IUiTreePlace | undefined, to: IUiTreePlace): ITreeConnectorSegmentOptions {
    const map = branchMap
    let x = from?.x ?? hubX
    let y = from?.y ?? hubY
    const cardTop = map === undefined ? 0 : 2 * hubY - map.cardBottom
    const cardBottom = map?.cardBottom ?? 100
    const above = to.side === EUiTreeSide.Above
    const below = to.side === EUiTreeSide.Below
    if (map !== undefined && from === undefined) {
      const halfWidth = (map.hubWidth * 50) / map.width
      if (above || below) {
        x += Math.max(-halfWidth + 0.6, Math.min(halfWidth - 0.6, (to.x - x) * 0.68))
        y = below ? cardBottom : cardTop
      } else {
        x += Math.sign(to.x - hubX) * halfWidth
        y += Math.max(cardTop + 3 - y, Math.min(cardBottom - 3 - y, (to.y - y) * 0.52))
      }
    }
    const bendX = (x + to.x) / 2
    const bendY = (y + to.y) / 2
    const vertical = above || below
    if (from?.side === EUiTreeSide.Left && to.side === EUiTreeSide.Right) {
      const enter = (x + hubX) / 2
      const exit = (hubX + to.x) / 2
      return {
        curve: `M ${x} ${y} C ${enter} ${y}, ${enter} ${hubY}, ${hubX} ${hubY} S ${exit} ${to.y}, ${to.x} ${to.y}`,
        joint: undefined,
      }
    }
    return {
      curve: vertical ? `M ${x} ${y} C ${x} ${bendY}, ${to.x} ${bendY}, ${to.x} ${to.y}` : `M ${x} ${y} C ${bendX} ${y}, ${bendX} ${to.y}, ${to.x} ${to.y}`,
      joint: map !== undefined && !vertical && (from === undefined || from.branch !== to.branch) ? { x: bendX, y: bendY } : undefined,
    }
  }

  const segments = $derived.by((): ISegment[] =>
    links.flatMap(link => {
      if (link.from === '' && routedNodes.has(link.to)) return []
      const child = nodeBySlug.get(link.to)
      const to = placeBySlug.get(link.to)
      if (child === undefined || to === undefined) return []
      const from = link.from === '' ? undefined : placeBySlug.get(link.from)
      if (link.from !== '' && from === undefined) return []
      const key = treeLinkKey(link.from, link.to)
      return [
        {
          key,
          ...segmentBetween(from, to),
          kind: treeLinkKind(child, link.from === '' ? undefined : nodeBySlug.get(link.from)),
          branch: branchTone(to),
          onPath: chain.has(key) ? 1 : 0,
        },
      ]
    }),
  )
  const groupSegments = $derived.by((): ISegment[] => {
    if (branchMap === undefined || groupSize.height === 0) return []
    const pad = (groupSize.radius * 100) / groupSize.height
    const clusterById = new Map(clusters.map(cluster => [cluster.group.id, cluster]))
    const segments: ISegment[] = []
    const add = (key: string, x: number, y: number, target: IVector2<number>, active: boolean): void => {
      const bend = (y + target.y) / 2
      segments.push({
        key,
        curve: `M ${x} ${y} C ${x} ${bend}, ${target.x} ${bend}, ${target.x} ${target.y}`,
        kind: EUiTreeLinkKind.Lit,
        branch: 0,
        onPath: active ? 1 : 0,
        joint: undefined,
      })
    }
    for (const cluster of clusters) {
      const parent = cluster.group.parent
      if (parent === undefined) continue
      const origin = clusterById.get(parent)
      const selectedInside = cluster.group.members.includes(selected)
      add(
        'group:' + cluster.group.id,
        origin?.labelX ?? hubX,
        origin === undefined ? branchMap.cardBottom : origin.bounds.maxY + pad,
        { x: cluster.labelX, y: cluster.bounds.minY - pad },
        selectedInside,
      )
      for (const key of cluster.group.children ?? []) {
        const target = placeBySlug.get(key)
        if (target !== undefined) add('child:' + key, cluster.labelX, cluster.bounds.maxY + pad, target, key === selected)
      }
    }
    return segments
  })
  const orderedSegments = $derived([...segments, ...groupSegments].toSorted((a, b) => a.onPath - b.onPath))

  const camera = createTreeCamera({
    viewport: () => viewport,
    canvas: () => stage,
    setZoom(view, value) {
      zoom = value
      view.style.setProperty('--tree-zoom', String(value))
    },
  })
  let fittedViewport: HTMLElement | undefined

  function boundedZoom(value: number): number {
    return Math.min(Math.max(value, Math.min(ZOOM_MIN, zoom)), ZOOM_MAX)
  }

  function zoomTo(next: number, anchor?: IVector2<number>): Promise<boolean> {
    return camera.move({ zoom: boundedZoom(next), ...(anchor === undefined ? {} : { anchor }) })
  }

  onDestroy(camera.cancel)

  function fit(): void {
    const view = viewport
    const canvas = stage
    if (presentation === EUiTreePresentation.Categories || view == null || canvas === undefined) return
    const size = pannable ? canvas.clientWidth : canvas.clientWidth / zoom
    const available = Math.min(view.clientWidth, view.clientHeight)
    if (size <= 0 || available <= 0 || view.clientWidth <= 4 || view.clientHeight <= TOOLS_ROOM) return
    const preferred = layout.defaultZoom ?? 0.85
    const frameHub = layout.frameHubFraction
    let nextZoom: number
    if (branchMap !== undefined && focusBounds !== undefined) {
      const scale = size / branchMap.width
      const width = (focusBounds.width * branchMap.width) / 100 + FOCUS_WIDTH_PADDING
      const height = (focusBounds.height * branchMap.height) / 100 + FOCUS_HEIGHT_PADDING
      const fitZoom = Math.min(FOCUS_DEFAULT_ZOOM, view.clientWidth / (width * scale), (view.clientHeight - TOOLS_ROOM) / (height * scale))
      nextZoom = Math.max(ZOOM_MIN, Math.min(fitZoom, ZOOM_MAX))
    } else if (branchMap !== undefined && frameHub !== undefined) {
      const hubHeight = (branchMap.hubWidth * 4) / 3
      const scale = size / branchMap.width
      nextZoom = Math.min(preferred, (frameHub * Math.min(view.clientWidth / branchMap.hubWidth, view.clientHeight / hubHeight)) / scale)
    } else if (branchMap !== undefined) {
      nextZoom = Math.min(preferred, (view.clientWidth - 4) / canvas.clientWidth, (view.clientHeight - TOOLS_ROOM) / canvas.clientHeight)
    } else {
      nextZoom = fillViewport ? preferred : Math.min(Math.max(available / size, ZOOM_MIN), 1)
    }
    const drawing = branchMap
    const focus = focusBounds ?? (drawing !== undefined && frameHub !== undefined ? { x: drawing.hubX, y: drawing.hubY } : { x: CENTRE, y: CENTRE })
    const anchor = treeMidpoint(view.getBoundingClientRect())
    if (drawing !== undefined && frameHub === undefined && focusBounds === undefined) anchor.y -= TOOLS_ROOM / 2
    const smooth = fittedViewport === view
    fittedViewport = view
    void camera.move({ zoom: nextZoom, point: { x: focus.x / 100, y: focus.y / 100 }, anchor }, smooth ? undefined : DIRECT_POSITION)
  }

  function zoomOut(): void {
    void zoomTo((camera.targetZoom ?? zoom) - ZOOM_STEP)
  }

  function zoomIn(): void {
    void zoomTo((camera.targetZoom ?? zoom) + ZOOM_STEP)
  }

  function treeNode(slug: string): HTMLElement | null | undefined {
    return viewport?.querySelector<HTMLElement>(`ui-tree-node[data-slug="${CSS.escape(slug)}"]`)
  }

  function focus(target: DOMRect, nextZoom: number, transition?: IUiTreeCameraTransition): void {
    const box = stage?.getBoundingClientRect()
    if (box === undefined || box.width === 0 || box.height === 0) return
    void camera.move({ zoom: nextZoom, point: treeCanvasPoint(treeMidpoint(target), box) }, transition)
  }

  function reveal(slug: string): void {
    if (presentation === EUiTreePresentation.Categories || viewport == null || slug === '') return
    const box = treeNode(slug)?.getBoundingClientRect()
    if (box === undefined) return
    const frame = viewport.getBoundingClientRect()
    if (box.left >= frame.left && box.right <= frame.right && box.top >= frame.top && box.bottom <= frame.bottom) return
    focus(box, zoom)
  }

  $effect(() => {
    const request = focusRequest
    const view = viewport
    if (request === undefined || view == null) return
    let current = true
    void tick().then(() => {
      if (!current || viewport !== view) return
      const box = treeNode(request.slug)?.getBoundingClientRect()
      if (box !== undefined) focus(box, Math.max(zoom, FOCUS_DEFAULT_ZOOM), request.transition)
    })
    return (): void => {
      current = false
    }
  })

  async function pick(slug: string, anchor: HTMLButtonElement): Promise<void> {
    const state = nodeBySlug.get(slug)?.state
    if (state !== EUiTreeState.Open && state !== EUiTreeState.Group) selected = slug
    if ((nodeBySlug.get(slug)?.dialog.id ?? '') !== '' && !(await zoomTo(1, treeMidpoint(anchor.getBoundingClientRect())))) return
    onSelect?.(slug, anchor)
  }

  $effect(() => {
    const canvas = stage
    if (!hasGroups || canvas === undefined) return
    const node = canvas.querySelector<HTMLElement>('ui-tree-node')
    const measure = (): void => {
      const fontSize = Number.parseFloat(getComputedStyle(canvas).fontSize)
      groupSize = { width: canvas.clientWidth, height: canvas.clientHeight, radius: (node?.offsetWidth ?? 44) / 2 + fontSize * 0.55 }
    }
    const size = new ResizeObserver(measure)
    size.observe(canvas)
    if (node !== null) size.observe(node)
    measure()
    return (): void => size.disconnect()
  })

  $effect.pre(() => {
    void span
    void frameKey
    void frameNodes
    const view = viewport
    const hub = stage?.querySelector('ui-tree-hub')
    if (view == null || hub == null) return
    const before = fittedViewport === view ? treeMidpoint(hub.getBoundingClientRect()) : undefined
    let current = true
    void tick().then(() => {
      if (!current || viewport !== view) return
      // Keep the hub still while new branch geometry is installed, then ease to the new framing.
      if (before !== undefined) {
        const after = treeMidpoint(hub.getBoundingClientRect())
        view.scrollBy({ left: after.x - before.x, top: after.y - before.y, behavior: 'instant' })
      }
      fit()
    })
    return (): void => {
      current = false
    }
  })

  $effect(() => {
    const slug = selected
    if (viewport != null) untrack(() => reveal(slug))
  })

  $effect(() => {
    const view = viewport
    const canvas = stage
    if (!pannable || view == null || canvas === undefined) return
    const detach = attachTreeCameraGestures(view, canvas, id, {
      hold: camera.hold,
      zoomBy: (factor, anchor) => {
        const next = boundedZoom(zoom * factor)
        if (next !== zoom) void camera.move({ zoom: next, ...(anchor === undefined ? {} : { anchor }) }, DIRECT_POSITION)
      },
    })
    let frame = 0
    const toolHost = tools === undefined ? null : view.parentElement
    const size = new ResizeObserver(([entry]) => {
      if (entry !== undefined) toolHost?.style.setProperty('--tree-viewport-height', entry.contentRect.height + 'px')
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(fit)
    })
    size.observe(view)
    return (): void => {
      size.disconnect()
      toolHost?.style.removeProperty('--tree-viewport-height')
      cancelAnimationFrame(frame)
      detach()
    }
  })
</script>

<ui-tree
  role="group"
  aria-label={label}
  data-tint={tint}
  data-root-captions={showRootCaptions}
  data-presentation={presentation}
  data-card-hub={cardHub ? 1 : undefined}
  data-layout={branchMap === undefined ? undefined : 'branches'}
  style:--tree-span={span}
  style:--tree-hub={hubRadius}
  style:--tree-hub-x={hubX + '%'}
  style:--tree-hub-y={hubY + '%'}
  style:--tree-branch-hub-width={branchMap === undefined ? undefined : branchMap.hubWidth + 'rem'}
  style:--tree-branch-width={branchMap === undefined ? undefined : branchMap.width + 'rem'}
  style:--tree-branch-height={branchMap === undefined ? undefined : branchMap.height + 'rem'}
>
  {#if presentation !== EUiTreePresentation.Categories}<ui-tree-tools>
      <UIButton
        intent={branchMap === undefined ? EUiButtonIntent.Quiet : EUiButtonIntent.Ghost}
        density={EUiButtonDensity.Compact}
        flags={EUiButtonFlags.Icon}
        label={words.zoomOut}
        disabled={zoom <= ZOOM_MIN}
        onclick={zoomOut}
      >
        <Icon
          name={EUiIconName.ZoomOut}
          size={16}
        />
      </UIButton>
      <UIButton
        intent={branchMap === undefined ? EUiButtonIntent.Quiet : EUiButtonIntent.Ghost}
        density={EUiButtonDensity.Compact}
        flags={EUiButtonFlags.Icon}
        label={words.zoomIn}
        disabled={zoom >= ZOOM_MAX}
        onclick={zoomIn}
      >
        <Icon
          name={EUiIconName.Zoom}
          size={16}
        />
      </UIButton>
      <UIButton
        intent={branchMap === undefined ? EUiButtonIntent.Quiet : EUiButtonIntent.Ghost}
        density={EUiButtonDensity.Compact}
        flags={EUiButtonFlags.Icon}
        label={words.zoomFit}
        onclick={fit}
      >
        <Icon
          name={EUiIconName.Recenter}
          size={16}
        />
      </UIButton>
      {@render tools?.()}
    </ui-tree-tools>{/if}
  <ui-tree-viewport
    bind:this={viewport}
    data-pan={pannable ? 1 : undefined}
    data-fill={fillViewport ? 1 : undefined}
  >
    <div class="tree-plane">
      <ui-tree-stage bind:this={stage}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {#each rings as radius, index (index)}
            <circle
              class="ring"
              cx={CENTRE}
              cy={CENTRE}
              r={radius}
            />
          {/each}
          {#each orderedSegments as segment (segment.key)}
            {#if branchMap !== undefined}<path
                class="tree-link-edge"
                d={segment.curve}
              />{/if}
            <path
              class="tree-link"
              data-kind={segment.kind}
              data-branch={segment.branch}
              data-highlighted={segment.onPath}
              d={segment.curve}
            />
            {#if segment.joint !== undefined}
              <circle
                class="tree-link-joint"
                data-branch={segment.branch}
                data-kind={segment.kind}
                data-highlighted={segment.onPath}
                cx={segment.joint.x}
                cy={segment.joint.y}
                r="0.32"
              />
            {/if}
          {/each}
        </svg>
        <ui-tree-hub>
          {#if branchMap === undefined || cardHub}{@render hub()}{:else}<div class="tree-hub-face">{@render hub()}</div>{/if}
        </ui-tree-hub>
        {#each clusters as cluster (cluster.group.id)}
          <div
            class="tree-node-group"
            role="group"
            aria-label={cluster.group.label}
            data-horizontal={cluster.horizontal ? 1 : undefined}
            data-grid={cluster.grid ? 1 : undefined}
            data-active={Flags.has(cluster.group.flags, EUiTreeGroupFlags.Active) || cluster.nodes.some(place => place.slug === selected) ? 1 : 0}
          >
            <svg
              class="tree-group-frame"
              viewBox="0 0 {groupSize.width} {groupSize.height}"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {#if cluster.grid}
                {@const { minX, minY, maxX, maxY } = cluster.bounds}
                <rect
                  x={(minX * groupSize.width) / 100 - groupSize.radius}
                  y={(minY * groupSize.height) / 100 - groupSize.radius}
                  width={((maxX - minX) * groupSize.width) / 100 + 2 * groupSize.radius}
                  height={((maxY - minY) * groupSize.height) / 100 + 2 * groupSize.radius}
                  rx={groupSize.radius}
                />
              {:else}
                <path
                  d={cluster.outline}
                  transform={cluster.horizontal ? 'matrix(0 1 1 0 0 0)' : undefined}
                />
              {/if}
            </svg>
            <span
              class="tree-group-label"
              aria-hidden="true"
              style:left={cluster.horizontal ? cluster.labelX + '%' : `calc(${cluster.labelX}% - ${groupSize.radius + 10}px)`}
              style:top={cluster.horizontal ? `calc(${cluster.labelY}% + ${groupSize.radius + 10}px)` : cluster.labelY + '%'}>{cluster.group.label}</span
            >
            {#each cluster.nodes as place (place.slug)}
              {@render draw(place)}
            {/each}
          </div>
        {/each}
        {#each ungrouped as place (place.slug)}
          {@render draw(place)}
        {/each}
      </ui-tree-stage>
    </div>
  </ui-tree-viewport>
</ui-tree>

{#snippet draw(place: IUiTreePlace)}
  {@const node = nodeBySlug.get(place.slug)}
  {#if node !== undefined}
    <UITreeNode
      {node}
      art={nodeArt}
      control={nodeControl}
      {place}
      branchTone={branchTone(place)}
      selected={selected === place.slug ? 1 : 0}
      {words}
      onPick={pick}
    />
  {/if}
{/snippet}
