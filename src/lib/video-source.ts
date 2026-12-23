/**
 * Every background video ships twice: an AV1 file (about 40% smaller at the
 * same visual quality) and the original H.264 file as the fallback. AV1 is used
 * only where the browser reports it can decode it smoothly; on phones it must
 * also be power-efficient (hardware decode), so we never trade battery for bytes.
 */
export const AV1_MP4_TYPE = 'video/mp4; codecs="av01.0.08M.08"';

export interface VideoSources {
  av1: string;
  h264: string;
  width: number;
  height: number;
  /** Approximate AV1 bitrate in bits per second, for the capability query. */
  bitrate: number;
}

export async function pickVideoSrc(
  video: HTMLVideoElement,
  sources: VideoSources,
  requirePowerEfficient: boolean
): Promise<string> {
  const canPlay = video.canPlayType(AV1_MP4_TYPE);
  if (!canPlay) return sources.h264;

  const capabilities = typeof navigator !== "undefined" ? navigator.mediaCapabilities : undefined;
  if (!capabilities?.decodingInfo) {
    return canPlay === "probably" && !requirePowerEfficient ? sources.av1 : sources.h264;
  }

  try {
    const info = await capabilities.decodingInfo({
      type: "file",
      video: {
        contentType: AV1_MP4_TYPE,
        width: sources.width,
        height: sources.height,
        bitrate: sources.bitrate,
        framerate: 30,
      },
    });
    if (info.supported && info.smooth && (!requirePowerEfficient || info.powerEfficient)) {
      return sources.av1;
    }
  } catch {
    // Fall through to the H.264 file.
  }
  return sources.h264;
}
