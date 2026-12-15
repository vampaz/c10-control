// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { EMPTY_PLAYBACK, type PlaybackState } from '@shared/types'
import TrackInfo from '@/components/TrackInfo.vue'

function mountTrackInfo(overrides: Partial<PlaybackState> = {}, props: Record<string, unknown> = {}) {
  return mount(TrackInfo, {
    props: {
      playback: { ...EMPTY_PLAYBACK, title: 'Radio One', isLive: true, ...overrides },
      playing: true,
      online: true,
      ...props,
    },
  })
}

describe('TrackInfo', () => {
  it('shows the live badge while a stream is playing', () => {
    const wrapper = mountTrackInfo()

    expect(wrapper.get('.eyebrow').text()).toBe('Live')
    expect(wrapper.get('.eyebrow').classes()).toContain('live')
  })

  it('keeps the badge row in place when a live stream is paused', () => {
    const wrapper = mountTrackInfo({ status: 'paused' }, { playing: false })

    expect(wrapper.get('.eyebrow').text()).toBe('Paused')
  })

  it('labels a stopped live stream without hiding the badge row', () => {
    const wrapper = mountTrackInfo({ status: 'stopped' }, { playing: false })

    expect(wrapper.get('.eyebrow').text()).toBe('Stopped')
  })

  it('shows offline when the speaker is unreachable', () => {
    const wrapper = mountTrackInfo({}, { online: false })

    expect(wrapper.get('.eyebrow').text()).toBe('Offline')
    expect(wrapper.get('.eyebrow').classes()).toContain('offline')
  })

  it('does not show a badge for a regular track', () => {
    const wrapper = mountTrackInfo({ isLive: false, duration: 200 }, { playing: false })

    expect(wrapper.find('.eyebrow').exists()).toBe(false)
  })
})
