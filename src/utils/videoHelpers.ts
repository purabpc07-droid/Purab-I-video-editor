export interface VideoEmbedInfo {
  type: 'video' | 'iframe';
  src: string;
  provider: 'direct' | 'youtube' | 'vimeo' | 'streamable';
  previewThumbnail?: string;
}

export function getSafeVideoEmbed(rawUrl: string): VideoEmbedInfo | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/') || trimmed.startsWith('./')) {
    return { type: 'video', src: trimmed, provider: 'direct' };
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }

    const host = parsed.hostname.toLowerCase();

    // YouTube
    if (host.includes('youtube.com')) {
      const videoId = parsed.searchParams.get('v');
      if (videoId) {
        return {
          type: 'iframe',
          provider: 'youtube',
          src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`,
          previewThumbnail: `https://img.youtube.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`,
        };
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return { type: 'iframe', provider: 'youtube', src: parsed.toString() };
      }
    }
    if (host === 'youtu.be') {
      const videoId = parsed.pathname.slice(1).split('/')[0];
      if (videoId) {
        return {
          type: 'iframe',
          provider: 'youtube',
          src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`,
          previewThumbnail: `https://img.youtube.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`,
        };
      }
    }

    // Vimeo
    if (host.includes('vimeo.com')) {
      const segments = parsed.pathname.split('/').filter(Boolean);
      const vimeoId = segments[segments.length - 1];
      if (vimeoId && /^\d+$/.test(vimeoId)) {
        return {
          type: 'iframe',
          provider: 'vimeo',
          src: `https://player.vimeo.com/video/${vimeoId}?autoplay=1`,
        };
      }
    }

    // Streamable (supports streamable.com/<code> and streamable.com/e/<code>)
    if (host === 'streamable.com' || host === 'www.streamable.com') {
      const segments = parsed.pathname.split('/').filter(Boolean);
      const code = segments[0] === 'e' ? segments[1] : segments[0];
      if (code && /^[a-zA-Z0-9_-]+$/.test(code)) {
        return {
          type: 'iframe',
          provider: 'streamable',
          src: `https://streamable.com/e/${encodeURIComponent(code)}?autoplay=1`,
          previewThumbnail: `https://cdn-cf-east.streamable.com/image/${encodeURIComponent(code)}.jpg`,
        };
      }
    }

    return { type: 'video', src: parsed.toString(), provider: 'direct' };
  } catch {
    return null;
  }
}
