'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { useBkGlassEnabled } from '../../glass-state'
import type { GlassViewHandle, GlassViewSpec, GlassViewStats } from './runtime'

/**
 * Registers a canvas with the shared WebGL2 controls glass renderer.
 * Respects Blink's global Liquid Glass toggle (`data-bk-glass="off"`) and
 * `prefers-reduced-transparency: reduce`: when disabled, zero canvases and
 * zero WebGL contexts are created, and `ready` returns `false` so controls
 * show their crisp CSS fallback immediately.
 */
export function useGlassCanvas(spec: GlassViewSpec, disabled = false) {
  const glassEnabled = useBkGlassEnabled()
  const active = glassEnabled && !disabled
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const specRef = useRef(spec)
  specRef.current = spec
  const handle = useRef<GlassViewHandle | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!active) {
      handle.current?.dispose()
      handle.current = null
      setReady(false)
      return
    }
    const canvas = canvasRef.current
    if (!canvas) return
    let disposed = false
    import('./runtime')
      .then(({ getGlassRuntime }) => getGlassRuntime())
      .then((runtime) => runtime.createView(canvas, () => specRef.current))
      .then((view) => {
        if (disposed) {
          view.dispose()
        } else {
          handle.current = view
          setReady(true)
        }
      })
      .catch(() => {
        if (!disposed) setReady(false)
      })
    return () => {
      disposed = true
      handle.current?.dispose()
      handle.current = null
      setReady(false)
    }
  }, [active])

  // Any React render (new props, theme, size) repaints once.
  useEffect(() => {
    handle.current?.invalidate()
  })

  const invalidate = useCallback(() => handle.current?.invalidate(), [])
  /** Running totals of GPU passes for this canvas (zero until the renderer is up). */
  const stats = useCallback((): GlassViewStats => handle.current?.stats() ?? { renders: 0, ms: 0 }, [])
  return { canvasRef, invalidate, stats, active, ready }
}
