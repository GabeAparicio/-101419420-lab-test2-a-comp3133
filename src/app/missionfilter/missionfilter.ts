import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-missionfilter',
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule, MatIconModule, MatSelectModule],
  templateUrl: './missionfilter.html',
  styleUrl: './missionfilter.scss',
})
export class Missionfilter {
  @Input() years: string[] = [];
  @Input() selectedYear = '';
  @Input() searchTerm = '';
  @Output() yearChange = new EventEmitter<string>();
  @Output() searchTermChange = new EventEmitter<string>();

  selectYear(year: string): void {
    this.selectedYear = year;
    this.yearChange.emit(year);
  }

  updateSearchTerm(searchTerm: string): void {
    this.searchTerm = searchTerm;
    this.searchTermChange.emit(searchTerm);
  }

  clearFilter(): void {
    this.selectedYear = '';
    this.searchTerm = '';
    this.yearChange.emit('');
    this.searchTermChange.emit('');
  }
}
