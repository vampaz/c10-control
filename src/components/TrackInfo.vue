<script setup lang="ts">
import { computed } from 'vue'
import type { PlaybackState } from '@shared/types'

const props = defineProps<{ playback: PlaybackState; playing: boolean; online: boolean }>()

const hasTrack = computed(() => props.playback.title.length > 0)

/**
 * Streams keep a badge while paused so the row stays in place and the layout
 * does not jump. Regular tracks have no badge.
 */
const badge = computed(() => {
  if (!props.online) {
    return { text: 'Offline', tone: 'offline' }
  }
  if (!props.playback.isLive) {
    return null
  }
  if (props.playing) {
    return { text: 'Live', tone: 'live' }
  }
  if (props.playback.status === 'paused') {
    return { text: 'Paused', tone: 'idle' }
  }
  return { text: 'Stopped', tone: 'idle' }
})

function display(value: string): string {
  return value && value.toLowerCase() !== 'unknown' ? value : ''
}
</script>

<template>
  <div class="track-info">
    <p v-if="badge" class="eyebrow" :class="badge.tone">{{ badge.text }}</p>

    <h1 class="title" aria-live="polite">{{ hasTrack ? playback.title : 'Nothing playing' }}</h1>

    <p v-if="display(playback.artist)" class="artist">{{ display(playback.artist) }}</p>
    <p v-if="display(playback.album)" class="album">{{ display(playback.album) }}</p>
    <p v-else-if="display(playback.subtitle)" class="album">{{ display(playback.subtitle) }}</p>
  </div>
</template>

<style scoped>
.track-info {
  display: grid;
  gap: 4px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 8px;
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-dim);
  min-height: 1em;
}

.eyebrow.live {
  color: var(--accent);
}

.eyebrow.offline {
  color: var(--danger);
}

.eyebrow.live::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

.title {
  margin: 0;
  font-size: clamp(1.6rem, 2.9vw, 2.4rem);
  font-weight: 500;
  line-height: 1.03;
  letter-spacing: -0.035em;
  text-wrap: balance;
  color: var(--ink);
}

.artist {
  margin: 8px 0 0;
  font-size: 0.95rem;
  color: var(--ink-dim);
}

.album {
  margin: 2px 0 0;
  font-size: 0.85rem;
  color: var(--ink-faint);
}

@media (max-width: 520px) {
  .title {
    font-size: clamp(1.3rem, 6vw, 1.7rem);
  }

  .eyebrow {
    margin-bottom: 6px;
  }

  .artist {
    margin-top: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .eyebrow.live::before {
    animation: none;
  }
}
</style>
