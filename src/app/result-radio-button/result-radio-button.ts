import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioButton } from 'primeng/radiobutton';

@Component({
  selector: 'app-radio-button',
  standalone: true,
  imports: [FormsModule, RadioButton],
  templateUrl: './result-radio-button.html',
  styleUrls: ['./result-radio-button.css']
})
export class ResultRadioButton {
  selectedResult: string = '';
  result = [
    { name: 'Đạt', code: '1' },
    { name: 'Không Đạt', code: '0' }
  ];
}
