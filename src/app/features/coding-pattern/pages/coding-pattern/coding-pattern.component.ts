import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

interface CodingPattern {
  id: number;
  formName: string;
  prefix: string;
  separator: string;
  digitLength: number;
  startNumber: number;
  example: string;
  description: string;
}

@Component({
  selector: 'app-coding-pattern',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './coding-pattern.component.html',
  styleUrl: './coding-pattern.component.scss'
})
export class CodingPatternComponent {
  patterns: CodingPattern[] = [
    { id: 1, formName: 'Measurement', prefix: 'M', separator: '', digitLength: 3, startNumber: 1, example: 'M001', description: 'Measurement unit coding' },
    { id: 2, formName: 'Asset', prefix: 'AST', separator: '-', digitLength: 4, startNumber: 1, example: 'AST-0001', description: 'Asset identification coding' },
    { id: 3, formName: 'Category', prefix: 'CAT', separator: '-', digitLength: 3, startNumber: 1, example: 'CAT-001', description: 'Category coding pattern' },
    { id: 4, formName: 'Work Order', prefix: 'WO', separator: '/', digitLength: 5, startNumber: 1, example: 'WO/00001', description: 'Work order number format' },
    { id: 5, formName: 'Inventory Part', prefix: 'INV', separator: '-', digitLength: 4, startNumber: 1, example: 'INV-0001', description: 'Inventory part number' },
    { id: 6, formName: 'Purchase Order', prefix: 'PO', separator: '-', digitLength: 4, startNumber: 1, example: 'PO-0001', description: 'Purchase order number' },
  ];

  editingPattern: CodingPattern | null = null;
  showDialog = false;
  isSaved = false;
  errors: { prefix?: string; digitLength?: string; startNumber?: string } = {};

  separatorOptions = [
    { value: 'none', label: 'None' },
    { value: '-', label: 'Dash (-)' },
    { value: '/', label: 'Slash (/)' },
    { value: '_', label: 'Underscore (_)' },
    { value: '.', label: 'Dot (.)' },
  ];

  generateExample(prefix: string, separator: string, digitLength: number, startNumber: number): string {
    const paddedNumber = startNumber.toString().padStart(digitLength, '0');
    return `${prefix}${separator}${paddedNumber}`;
  }

  getPreviewExamples(): string[] {
    if (!this.editingPattern) return [];
    return [0, 1, 2].map(offset =>
      this.generateExample(
        this.editingPattern!.prefix,
        this.editingPattern!.separator,
        this.editingPattern!.digitLength,
        this.editingPattern!.startNumber + offset
      )
    );
  }

  handleEdit(pattern: CodingPattern): void {
    this.editingPattern = { ...pattern };
    this.errors = {};
    this.showDialog = true;
  }

  handleInputChange(field: string, value: any): void {
    if (!this.editingPattern) return;
    (this.editingPattern as any)[field] = value;

    // Update example in real-time
    if (['prefix', 'separator', 'digitLength', 'startNumber'].includes(field)) {
      this.editingPattern.example = this.generateExample(
        this.editingPattern.prefix,
        this.editingPattern.separator,
        this.editingPattern.digitLength,
        this.editingPattern.startNumber
      );
    }

    if ((this.errors as any)[field]) {
      this.errors = { ...this.errors, [field]: '' };
    }
  }

  handleSeparatorChange(value: string): void {
    this.handleInputChange('separator', value === 'none' ? '' : value);
  }

  getSeparatorValue(): string {
    return this.editingPattern?.separator || 'none';
  }

  validateForm(): boolean {
    const newErrors: typeof this.errors = {};
    if (!this.editingPattern) return false;

    if (!this.editingPattern.prefix.trim()) newErrors.prefix = 'Prefix is required';
    if (this.editingPattern.digitLength < 1 || this.editingPattern.digitLength > 10) {
      newErrors.digitLength = 'Digit length must be between 1 and 10';
    }
    if (this.editingPattern.startNumber < 0) {
      newErrors.startNumber = 'Start number must be 0 or greater';
    }

    this.errors = newErrors;
    return Object.keys(newErrors).length === 0;
  }

  handleSave(): void {
    if (!this.validateForm() || !this.editingPattern) return;

    this.patterns = this.patterns.map(p =>
      p.id === this.editingPattern!.id ? this.editingPattern! : p
    );

    this.showDialog = false;
    this.editingPattern = null;
    this.isSaved = true;

    setTimeout(() => (this.isSaved = false), 3000);
  }

  handleCancel(): void {
    this.showDialog = false;
    this.editingPattern = null;
    this.errors = {};
  }
}
