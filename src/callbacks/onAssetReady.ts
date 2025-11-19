import { AnyAsset } from '../types/asset';

export interface AssetReadyContext {
  jobId: string;
  [key: string]: any;
}

/**
 * Default callback when an asset is ready.
 * You can replace this with your own implementation (e.g. webhook, DB write, etc.).
 */
export async function onAssetReady(asset: AnyAsset, ctx: AssetReadyContext): Promise<void> {
  // For now, just log.
  console.log('Asset ready:', {
    jobId: ctx.jobId,
    asset
  });
}
