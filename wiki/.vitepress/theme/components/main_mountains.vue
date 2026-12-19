<template>
  <div class="landingPage" aria-hidden="true">
    <canvas ref="bgRef"></canvas>
    <div ref="landscapeRef" class="landscape">
      <div v-for="i in [4, 3, 2, 1, 0]" :key="i" :class="`landscapeItem m3-layer-${i}`"></div>
    </div>
  </div>
</template>

<style>
.landingPage {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background-color: var(--background);
}

.landingPage canvas,
.landscape,
.landscape .landscapeItem {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.landscape,
.landscape .landscapeItem {
  z-index: 0;
  background-color: transparent !important;
}

.landscape .landscapeItem {
  top: auto;
  bottom: -100%;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: 50% 100%;
  transition: bottom 1s cubic-bezier(0.33, 0, 0, 1);
}

html:not(.dark) .landscape .landscapeItem {
  filter: invert(0.92);
}

.landscape .landscapeItem.animateIn {
  bottom: 0;
}

.landscape .m3-layer-4 { z-index: 2; background-image: url(/img/mountains/4.svg); transition-delay: 0.55s; }
.landscape .m3-layer-3 { z-index: 3; background-image: url(/img/mountains/3.svg); transition-delay: 0.42s; }
.landscape .m3-layer-2 { z-index: 4; background-image: url(/img/mountains/2.svg); transition-delay: 0.3s; }
.landscape .m3-layer-1 { z-index: 5; background-image: url(/img/mountains/1.svg); transition-delay: 0.18s; }
.landscape .m3-layer-0 { z-index: 6; background-image: url(/img/mountains/0.svg); transition-delay: 0.06s; }
</style>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const bgRef = ref<HTMLCanvasElement | null>(null)
const landscapeRef = ref<HTMLDivElement | null>(null)

let rafId = 0
let cleanup: (() => void) | null = null

onMounted(() => {
  const canvas = bgRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return

  let width = 0
  let height = 0
  const resize = () => {
    width = canvas.width = window.innerWidth
    height = canvas.height = window.innerHeight
  }
  resize()

  const stars = Array.from({ length: Math.min(120, Math.floor(width / 14)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height * 0.72,
    size: Math.random() * 1.8 + 0.3,
    speed: Math.random() * 0.08 + 0.02
  }))

  const makeMeteor = () => ({
    x: Math.random() * width,
    y: 0,
    len: Math.random() * 80 + 15,
    speed: Math.random() * 9 + 6,
    size: Math.random() * 1.1 + 0.2,
    wait: Date.now() + Math.random() * 3500 + 600,
    active: false
  })
  const meteors = [makeMeteor(), makeMeteor()]

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const drawFrame = () => {
    if (!document.hidden) {
      const dark = document.documentElement.classList.contains('dark')
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = dark ? 'rgba(255,255,255,0.75)' : 'rgba(26,27,33,0.35)'
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.85)' : 'rgba(26,27,33,0.45)'

      for (const s of stars) {
        if (!reducedMotion) {
          s.x -= s.speed
          if (s.x < 0) {
            s.x = width
            s.y = Math.random() * height * 0.72
            continue
          }
        }
        ctx.fillRect(s.x, s.y, s.size, s.size)
      }

      if (!reducedMotion) {
        const now = Date.now()
        for (let i = 0; i < meteors.length; i++) {
          const m = meteors[i]
          if (m.active) {
            m.size -= 0.015
            m.x -= m.speed
            m.y += m.speed
            if (m.x < 0 || m.y >= height || m.size <= 0) {
              meteors[i] = makeMeteor()
            } else {
              ctx.lineWidth = m.size
              ctx.beginPath()
              ctx.moveTo(m.x, m.y)
              ctx.lineTo(m.x + m.len, m.y - m.len)
              ctx.stroke()
            }
          } else if (m.wait < now) {
            m.active = true
          }
        }
      }
    }
    if (!reducedMotion) rafId = requestAnimationFrame(drawFrame)
  }

  window.addEventListener('resize', resize, { passive: true })
  cleanup = () => window.removeEventListener('resize', resize)

  requestAnimationFrame(() => {
    landscapeRef.value?.querySelectorAll('.landscapeItem').forEach(el => el.classList.add('animateIn'))
  })
  drawFrame()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
  cleanup?.()
})
</script>
