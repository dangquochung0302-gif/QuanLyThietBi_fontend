import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-textarea',
  standalone: true,
  imports: [FormsModule, TextareaModule ],
  templateUrl: './input-text-area.html',
  styleUrls: ['./input-text-area.css']
})
export class InputTextArea {
  content: string = '';
}
