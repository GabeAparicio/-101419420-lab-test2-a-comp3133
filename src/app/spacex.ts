import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, shareReplay } from 'rxjs';

import {
  SpaceXLaunchApiResponse,
  SpaceXMission,
  SpaceXMissionApiResponse,
} from './models/spacex-mission.model';

@Injectable({
  providedIn: 'root',
})
export class Spacex {
  private readonly apiUrl = 'https://api.spacexdata.com/v3/launches';
  private launches$?: Observable<SpaceXMission[]>;

  constructor(private readonly http: HttpClient) {}

  getLaunches(): Observable<SpaceXMission[]> {
    if (!this.launches$) {
      this.launches$ = this.http.get<SpaceXLaunchApiResponse[]>(this.apiUrl).pipe(
        map((missions) => missions.map((mission) => this.normalizeMission(mission))),
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }

    return this.launches$;
  }

  getLaunchesByYear(year: string): Observable<SpaceXMission[]> {
    return this.getLaunches().pipe(
      map((missions) => missions.filter((mission) => mission.launch_year === year)),
    );
  }

  getMissionByFlightNumber(flightNumber: number): Observable<SpaceXMission> {
    return this.getLaunches().pipe(
      map((missions) => missions.find((mission) => mission.flight_number === flightNumber)),
      map((mission) => {
        if (!mission) {
          throw new Error('Mission not found');
        }

        return mission;
      }),
    );
  }

  private normalizeMission(mission: SpaceXLaunchApiResponse): SpaceXMission {
    return {
      flight_number: mission.flight_number,
      mission_name: mission.mission_name,
      launch_year: mission.launch_year,
      details: mission.details,
      mission_patch_small: mission.links?.mission_patch_small ?? null,
      rocket: {
        rocket_name: mission.rocket?.rocket_name ?? 'Unknown rocket',
        rocket_type: mission.rocket?.rocket_type ?? 'Unknown type',
      },
      links: {
        mission_patch_small: mission.links?.mission_patch_small ?? null,
        article_link: mission.links?.article_link ?? null,
        wikipedia: mission.links?.wikipedia ?? null,
        video_link: mission.links?.video_link ?? null,
      },
    };
  }
}
