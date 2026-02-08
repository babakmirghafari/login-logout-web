import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-measurement-form',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './measurement-form.component.html',
  styleUrl: './measurement-form.component.scss'
})
export class MeasurementFormComponent implements OnInit {
  isEdit = false;
  measurementId: number | null = null;

  formData = {
    code: '',
    name: '',
    description: '',
  };

  errors: { code?: string; name?: string; description?: string } = {};
  isSaved = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.measurementId = parseInt(idParam, 10);
      // Load mock data for edit
      this.formData = {
        code: 'M001',
        name: 'Meter',
        description: 'Standard unit of length measurement',
      };
    }
  }

  handleInputChange(field: string, value: string): void {
    (this.formData as any)[field] = value;
    this.isSaved = false;
    if ((this.errors as any)[field]) {
      this.errors = { ...this.errors, [field]: '' };
    }
  }

  validateForm(): boolean {
    const newErrors: typeof this.errors = {};

    if (!this.formData.code.trim()) newErrors.code = 'Code is required';
    if (!this.formData.name.trim()) newErrors.name = 'Name is required';
    if (!this.formData.description.trim()) newErrors.description = 'Description is required';

    this.errors = newErrors;
    return Object.keys(newErrors).length === 0;
  }

  handleSave(): void {
    if (this.validateForm()) {
      console.log('Saving measurement:', this.formData);
      this.isSaved = true;
      setTimeout(() => {
        this.goBack();
      }, 1500);
    }
  }

  goBack(): void {
    this.router.navigate(['/app/measurement']);
  }
}
