import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/ShareSheet'

@iOS({ language: 'swift', implementation: { className: 'HybridShareSheet' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridShareSheet' } })
export declare class ShareSheet extends HybridObject {
  static shareURL(url: string): Promise<void>
}
