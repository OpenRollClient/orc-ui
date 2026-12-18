<script lang="ts">
  import type { ComponentProps } from 'svelte'
  import type { Vector3 } from 'three'
  import type { OrbitControls as OrbitControlsInstance } from 'three/examples/jsm/controls/OrbitControls.js'

  import { OrbitControls as ExtrasOrbitControls, useOrbitControls } from '@threlte/extras'

  // @threlte/extras 9.22.2's component type loses the inherited instance props
  // (`target`, `enableDamping`, `oncreate`, ...). The runtime component still
  // forwards them through `<T>`, so this wrapper accepts them once and applies
  // them to the real controls instance instead of casting at every call site.
  type Props = ComponentProps<typeof ExtrasOrbitControls> & {
    target?: Vector3 | [number, number, number]
    enableDamping?: boolean
    dampingFactor?: number
    enabled?: boolean
    enablePan?: boolean
    enableZoom?: boolean
    minDistance?: number
    maxDistance?: number
    minPolarAngle?: number
    maxPolarAngle?: number
    minAzimuthAngle?: number
    maxAzimuthAngle?: number
    autoRotate?: boolean
    autoRotateSpeed?: number
    zoomToCursor?: boolean
    oncreate?: (ref: OrbitControlsInstance) => void
  }

  let { target, enableDamping, dampingFactor, oncreate, ...rest }: Props = $props()
  const orbit = useOrbitControls()

  $effect(() => {
    const controls = orbit.current
    if (!controls) return
    if (target !== undefined) {
      if (Array.isArray(target)) controls.target.set(target[0], target[1], target[2])
      else controls.target.copy(target)
    }
    if (enableDamping !== undefined) controls.enableDamping = enableDamping
    if (dampingFactor !== undefined) controls.dampingFactor = dampingFactor
    controls.update()
    oncreate?.(controls)
  })
</script>

<ExtrasOrbitControls {...rest} />
