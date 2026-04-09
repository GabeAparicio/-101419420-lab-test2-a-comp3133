import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';

import { Spacex } from '../spacex';
import { SpaceXMission } from '../models/spacex-mission.model';
import { Missionfilter } from '../missionfilter/missionfilter';

@Component({
  selector: 'app-missionlist',
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    Missionfilter,
    RouterLink,
  ],
  templateUrl: './missionlist.html',
  styleUrl: './missionlist.scss',
})
export class Missionlist implements OnInit {
  allMissions: SpaceXMission[] = [];
  missions: SpaceXMission[] = [];
  launchYears: string[] = [];
  selectedYear = '';
  searchTerm = '';
  loading = true;
  errorMessage = '';

  constructor(
    private readonly spacexService: Spacex,
    private readonly changeDetectorRef: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadMissions();
  }

  onYearChange(year: string): void {
    this.selectedYear = year;
    this.applyFilter();
  }

  onSearchTermChange(searchTerm: string): void {
    this.searchTerm = searchTerm.trim().toLowerCase();
    this.applyFilter();
  }

  trackMission(index: number, mission: SpaceXMission): number {
    return mission.flight_number;
  }

  displayPatch(mission: SpaceXMission): string {
    return mission.mission_patch_small || 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=640&q=80';
  }

  private loadMissions(): void {
    this.loading = true;
    this.errorMessage = '';

    this.spacexService.getLaunches().subscribe({
      next: (missions) => {
        this.allMissions = [...missions].sort((left, right) => right.flight_number - left.flight_number);
        this.launchYears = [...new Set(this.allMissions.map((mission) => mission.launch_year))].sort(
          (left, right) => Number(right) - Number(left),
        );
        this.applyFilter();
        this.loading = false;
        this.changeDetectorRef.detectChanges();
      },
      error: () => {
        this.errorMessage = 'We could not load the SpaceX launch data right now.';
        this.missions = [];
        this.loading = false;
        this.changeDetectorRef.detectChanges();
      },
    });
  }

  private applyFilter(): void {
    const filteredMissions = this.allMissions.filter((mission) => {
      const matchesYear = !this.selectedYear || mission.launch_year === this.selectedYear;
      const searchValue = `${mission.mission_name} ${mission.rocket.rocket_name} ${mission.rocket.rocket_type}`.toLowerCase();
      const matchesSearch = !this.searchTerm || searchValue.includes(this.searchTerm);

      return matchesYear && matchesSearch;
    });

    this.missions = filteredMissions;
  }
}
