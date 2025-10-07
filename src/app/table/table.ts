import {Component, EventEmitter, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

interface Experiment {
  stt: number;
  ngay: string;
  noidung: string;
  ketqua: 'Đạt' | 'Không đạt';
}

@Component({
  selector: 'text-table',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './table.html',
  styleUrls: ['./table.css']
})
export class TestTableComponent {
  experiments: Experiment[] = [
    { stt: 1, ngay: '2025-10-01', noidung: 'Test chức năng A', ketqua: 'Đạt' },
    { stt: 2, ngay: '2025-10-02', noidung: 'Test chức năng B', ketqua: 'Không đạt' },
    { stt: 3, ngay: '2025-10-03', noidung: 'Test chức năng C', ketqua: 'Đạt' }
  ];

  @Output() addClicked = new EventEmitter<void>();

    onAddClicked() {
    this.addClicked.emit(); // 🔥 Notify parent
  }

  editRow(row: Experiment) {
    alert('Sửa: ' + row.noidung);
  }

  deleteRow(row: Experiment) {
    this.experiments = this.experiments.filter(e => e !== row);
  }
}
