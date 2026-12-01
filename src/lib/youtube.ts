export type VideoItem = {
  id: string;
  title: string;
  description: string;
  date: string;
  category: "DnD" | "BG3" | "Diablo";
};

type YouTubePlaylistResponse = {
  items: Array<{
    snippet: {
      title: string;
      description: string;
      publishedAt: string;
      resourceId: {
        videoId: string;
      };
    };
    contentDetails?: { videoPublishedAt?: string };
  }>;
};

export async function fetchYouTubeVideos(
  category: "DnD" | "BG3" | "Diablo"
): Promise<VideoItem[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;

  const playlistMap: Record<"DnD" | "BG3" | "Diablo", string> = {
    DnD: process.env.YOUTUBE_PLAYLIST_DND || "",
    BG3: process.env.YOUTUBE_PLAYLIST_BG3 || "",
    Diablo: process.env.YOUTUBE_PLAYLIST_DIABLO || "",
  };

  const playlistId = playlistMap[category];

  if (!apiKey || !playlistId) {
    console.warn("YouTube configuration missing for category:", category);
    return [];
  }

  try {
    const query = new URLSearchParams({
      part: "snippet,contentDetails",
      maxResults: "10",
      playlistId,
      key: apiKey,
    });
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?${query}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(10000) }
    );

    if (!res.ok) {
      console.warn("YouTube API unavailable:", category, res.status);
      return [];
    }

    const data: YouTubePlaylistResponse = await res.json();
    return data.items
      .filter((item) => Boolean(item.snippet?.resourceId?.videoId))
      .map((item) => ({
        id: item.snippet.resourceId.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        date: item.contentDetails?.videoPublishedAt ?? item.snippet.publishedAt,
        category,
      }));
  } catch {
    console.warn("YouTube videos temporarily unavailable:", category);
    return [];
  }
}


export type ChannelVideo = Omit<VideoItem, "category"> & {category: "YouTube"};

/** The channel's uploads playlist includes videos outside the three game playlists. */
export async function fetchLatestChannelVideos(): Promise<ChannelVideo[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return [];
  try {
    const handle = new URLSearchParams({part:"contentDetails",forHandle:"@gg_asli",key});
    const channelResponse = await fetch(`https://www.googleapis.com/youtube/v3/channels?${handle}`, {next:{revalidate:3600},signal:AbortSignal.timeout(10000)});
    if (!channelResponse.ok) return [];
    const channels: {items?: {contentDetails?: {relatedPlaylists?: {uploads?: string}}}[]} = await channelResponse.json();
    const uploads = channels.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
    if (!uploads) return [];
    const query = new URLSearchParams({part:"snippet,contentDetails",playlistId:uploads,maxResults:"15",key});
    const response = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?${query}`, {next:{revalidate:3600},signal:AbortSignal.timeout(10000)});
    if (!response.ok) return [];
    const data:YouTubePlaylistResponse = await response.json();
    return (data.items??[]).filter(item=>Boolean(item.snippet?.resourceId?.videoId)&&!["Private video","Deleted video"].includes(item.snippet.title)).map(item=>({
      id:item.snippet.resourceId.videoId,
      title:item.snippet.title,
      description:item.snippet.description,
      date:item.contentDetails?.videoPublishedAt??item.snippet.publishedAt,
      category:"YouTube" as const,
    })).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  } catch {
    return [];
  }
}

function decodeFeedText(value:string) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi,(match,entity:string)=>{
    const named:Record<string,string>={amp:"&",lt:"<",gt:">",quot:'"',apos:"'"};
    if(entity.startsWith("#")){
      const code=entity.startsWith("#x")?parseInt(entity.slice(2),16):parseInt(entity.slice(1),10);
      return code>=0&&code<=0x10ffff?String.fromCodePoint(code):match;
    }
    return named[entity]??match;
  });
}
/** Public uploads feed for preview deployments without an API credential. */
export async function fetchPublicChannelVideos():Promise<ChannelVideo[]> {
  try{
    const options={next:{revalidate:3600},signal:AbortSignal.timeout(10000)};
    const page=await fetch("https://www.youtube.com/@gg_asli",{...options,headers:{"Accept-Language":"en-US"}});
    if(!page.ok)return [];
    const html=await page.text();
    const channelId=html.match(/"externalId"\s*:\s*"(UC[\w-]{22})"/)?.[1]??html.match(/<meta[^>]+itemprop="channelId"[^>]+content="(UC[\w-]{22})"/)?.[1];
    if(!channelId)return [];
    const feed=await fetch("https://www.youtube.com/feeds/videos.xml?channel_id="+channelId,{next:{revalidate:3600},signal:AbortSignal.timeout(10000)});
    if(!feed.ok)return [];
    const xml=await feed.text();
    return Array.from(xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g),m=>{
      const entry=m[1];
      const id=entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1]??"";
      const title=decodeFeedText(entry.match(/<title>([\s\S]*?)<\/title>/)?.[1]??"");
      const date=entry.match(/<published>([^<]+)<\/published>/)?.[1]??"";
      return {id,title,date,description:"",category:"YouTube" as const};
    }).filter(v=>v.id&&v.title&&Number.isFinite(Date.parse(v.date))).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  }catch{return []}
}
