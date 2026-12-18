<script lang="ts">
  import { Canvas, T } from '@threlte/core'
  import { HTML } from '@threlte/extras'


  import OrbitControls from './OrbitControls.svelte'
  import { ORCard } from '@openrollclient/ui'
  import { EUiWindowFlags } from '@openrollclient/ui'
  import { UIWindow } from '@openrollclient/ui'
  import {spell,item,creature,hand} from './cards.js'
  let revision=$state(0)
  let stage=$state()
  const loading=false, failure=''
  const CARD_SCALE = 0.078
</script>

<svelte:head><title>ORC · Card World</title></svelte:head>

<UIWindow
  flags={EUiWindowFlags.Fill}
  title="ORCards — 3D world"
>
  <p><button type="button" onclick={()=>revision++}>Reset view</button> <button type="button" onclick={()=>stage.requestFullscreen()}>Full screen</button> Drag to orbit. Scroll to zoom. Inspect a standing spell, a flat item, a fanned hand and a creature plaque.</p>
  {#if failure !== ''}<p role="alert">{failure}</p>{/if}

  <div class="world-stage" bind:this={stage}>
    {#if loading}
      <p class="world-stage-wait">Summoning entities…</p>
    {/if}
    <div class="vfx-lab-canvas world-stage-canvas">
      {#key revision}<Canvas dpr={[1, 1.5]}>
        <T.PerspectiveCamera
          makeDefault
          position={[0, 2.6, 4.6]}
          fov={45}
        >
          <OrbitControls
            target={[0, 0.85, 0]}
            enableDamping
            maxPolarAngle={1.52}
          />
        </T.PerspectiveCamera>

        <T.AmbientLight intensity={0.75} />
        <T.DirectionalLight
          position={[4, 6, 3]}
          intensity={1.1}
        />

        <T.Mesh
          rotation.x={-Math.PI / 2}
          position.y={0}
        >
          <T.CircleGeometry args={[7, 48]} />
          <T.MeshStandardMaterial
            color="#221d2b"
            roughness={0.95}
          />
        </T.Mesh>

        {#if !loading && spell !== undefined}
          <T.Group
            position={[-1.7, 1.06, 0]}
            rotation.y={0.35}
          >
            <HTML
              transform
              scale={CARD_SCALE}
            >
              <div style="width:260px"><ORCard entity={spell} /></div>
            </HTML>
          </T.Group>

          <T.Group
            position={[0.4, 0.02, 1.2]}
            rotation.x={-Math.PI / 2}
            rotation.z={-0.4}
          >
            <HTML
              transform
              scale={CARD_SCALE}
            >
              <div style="width:230px"><ORCard entity={item} /></div>
            </HTML>
          </T.Group>

          <T.Group
            position={[1.9, 0.75, 0.7]}
            rotation.y={-0.45}
          >
            {#each hand as h, i (i)}
              <T.Group
                position={[(i - 1) * 0.34, 0, i * 0.02]}
                rotation.z={(1 - i) * 0.22}
              >
                <HTML
                  transform
                  scale={CARD_SCALE}
                >
                  <div
                    class="orcard-zoom"
                    style="width:260px"
                  >
                    <ORCard entity={h} />
                  </div>
                </HTML>
              </T.Group>
            {/each}
          </T.Group>

          <T.Group position={[0, 1.95, -1.3]}>
            <HTML
              transform
              scale={CARD_SCALE}
            >
              <div style="width:420px">
                <ORCard
                  entity={creature}
                  variant="horizontal"
                />
              </div>
            </HTML>
          </T.Group>
        {/if}
      </Canvas>{/key}
    </div>
  </div>
</UIWindow>

<style>
  p {
    max-width: 48rem;
    margin: 0 0 0.75rem;
    padding: 0 1.5rem;
    font-size: 0.875rem;
    color: var(--color-ink-muted, #a1a1aa);
  }

  button{font:inherit;color:var(--color-ink);border:1px solid var(--color-stroke);padding:.3em .75em;cursor:pointer}
  .world-stage:fullscreen{width:100%;height:100%;margin:0}
  .world-stage {
    position: relative;
    width: 98%;
    height: 78vh;
    margin: 0 auto 1rem;
    overflow: hidden;
    border: 1px solid color-mix(in srgb, #fff 10%, transparent);
    border-radius: 0.75rem;
    background: #141218;
  }

  .world-stage-wait {
    position: absolute;
    inset: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }

  .world-stage-canvas {
    position: absolute;
    inset: 0;
  }

  .orcard-zoom {
    zoom: 0.58;
  }
</style>
