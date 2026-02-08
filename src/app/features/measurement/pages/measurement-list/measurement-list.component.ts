import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

interface Measurement {
  id: number;
  code: string;
  name: string;
  description: string;
  createdAt: string;
}

@Component({
  selector: 'app-measurement-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './measurement-list.component.html',
  styleUrl: './measurement-list.component.scss'
})
export class MeasurementListComponent {
  measurements: Measurement[] = [
    { id: 1, code: 'M001', name: 'Meter', description: 'Standard unit of length measurement', createdAt: 'Jan 10, 2026' },
    { id: 2, code: 'M002', name: 'Kilogram', description: 'Standard unit of mass measurement', createdAt: 'Jan 10, 2026' },
    { id: 3, code: 'M003', name: 'Liter', description: 'Standard unit of volume measurement', createdAt: 'Jan 10, 2026' },
    { id: 4, code: 'M004', name: 'Piece', description: 'Count or quantity of items', createdAt: 'Jan 9, 2026' },
    { id: 5, code: 'M005', name: 'Hour', description: 'Unit of time measurement', createdAt: 'Jan 9, 2026' },
    { id: 6, code: 'M006', name: 'Celsius', description: 'Temperature measurement unit', createdAt: 'Jan 8, 2026' },
  ];

  searchTerm = '';
  deleteId: number | null = null;

  constructor(private router: Router) {}

  get filteredMeasurements(): Measurement[] {
    const term = this.searchTerm.toLowerCase();
    return this.measurements.filter(m =>
      m.code.toLowerCase().includes(term) ||
      m.name.toLowerCase().includes(term) ||
      m.description.toLowerCase().includes(term)
    );
  }

  onAdd(): void {
    this.router.navigate(['/app/measurement/add']);
  }

  onEdit(id: number): void {
    this.router.navigate(['/app/measurement/edit', id]);
  }

  confirmDelete(): void {
    if (this.deleteId) {
      this.measurements = this.measurements.filter(m => m.id !== this.deleteId);
      this.deleteId = null;
    }
  }

  cancelDelete(): void {
    this.deleteId = null;
  }
}
