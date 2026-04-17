// types/video.d.ts

export interface IVideo {
  video_id: string;
  nickname: string;
  avatar_url?: string;
  video_describe: string;
  cover_url: string;
  video_url: string;
  dianzan: number;
  pinglun: number;
  zhuanfa: number;
  is_dianzan?: boolean;
  create_time?: Date;
}

export interface IVideoListResponse {
  code: number;
  msg: string;
  data: {
    list: IVideo[];
    total: number;
    page: number;
    page_size: number;
  };
}
