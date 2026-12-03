import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/PhotoLibrary'

@iOS({ language: 'swift', implementation: { className: 'HybridPhotoLibrary' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridPhotoLibrary' } })
export declare class PhotoLibrary extends HybridObject {
  static saveImage(url: string): Promise<void>
}
