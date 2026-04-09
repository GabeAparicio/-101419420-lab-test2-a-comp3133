export interface SpaceXLinks {
  mission_patch_small: string | null;
  article_link: string | null;
  wikipedia: string | null;
  video_link: string | null;
}

export interface SpaceXRocket {
  rocket_name: string;
  rocket_type: string;
}

export interface SpaceXLaunchApiResponse {
  flight_number: number;
  mission_name: string;
  launch_year: string;
  details: string | null;
  links: SpaceXLinks;
  rocket: SpaceXRocket;
}

export interface SpaceXMissionApiResponse extends SpaceXLaunchApiResponse {}

export interface SpaceXMission {
  flight_number: number;
  mission_name: string;
  launch_year: string;
  details: string | null;
  mission_patch_small: string | null;
  rocket: SpaceXRocket;
  links: SpaceXLinks;
}