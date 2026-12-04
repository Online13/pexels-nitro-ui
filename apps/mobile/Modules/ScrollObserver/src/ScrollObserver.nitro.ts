import { Android, iOS, type HybridObject } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'

export * from '#nitro/ScrollObserver'

@iOS({ language: 'swift', implementation: { className: 'HybridScrollObserver' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridScrollObserver' } })
export declare class ScrollObserver extends HybridObject {
  public constructor()
  observe(container: View, threshold: number, onChange: (isPastThreshold: boolean) => void): void
  stop(): void
}
