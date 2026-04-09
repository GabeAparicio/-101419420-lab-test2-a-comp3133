import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { Spacex } from '../spacex';
import { SpaceXMission } from '../models/spacex-mission.model';

@Component({
  selector: 'app-missiondetails',
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatDividerModule,
    MatIconModule,
    MatProgressSpinnerModule,
    RouterLink,
  ],
  templateUrl: './missiondetails.html',
  styleUrl: './missiondetails.scss',
})
export class Missiondetails implements OnInit {
  mission: SpaceXMission | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly spacexService: Spacex,
    private readonly changeDetectorRef: ChangeDetectorRef,
  ) {}

  async ngOnInit(): Promise<void> {
    const flightNumber = Number(this.route.snapshot.paramMap.get('flightNumber'));

    if (!Number.isFinite(flightNumber)) {
      this.loading = false;
      this.errorMessage = 'The selected mission could not be found.';
      return;
    }

    try {
      this.mission = await firstValueFrom(this.spacexService.getMissionByFlightNumber(flightNumber));
    } catch {
      this.errorMessage = 'We could not load the mission details right now.';
    } finally {
      this.loading = false;
      this.changeDetectorRef.detectChanges();
    }
  }

  displayPatch(): string {
    return this.mission?.mission_patch_small || 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?auto=format&fit=crop&w=900&q=80';
  }
}
