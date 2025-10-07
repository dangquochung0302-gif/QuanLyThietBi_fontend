import { Component } from '@angular/core';
import { Tree } from './tree/tree';
import { ResultRadioButton } from './result-radio-button/result-radio-button';
import { RouterOutlet } from '@angular/router';
import { DatePicker } from './date-picker/date-picker';
import { InputTextArea } from './input-text-area/input-text-area';
import { TestTableComponent } from './table/table';
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-root',
  standalone: true,
    imports: [Tree, ResultRadioButton, DatePicker, InputTextArea, TestTableComponent, NgIf],
  templateUrl: `./app.html`,
  styleUrls: [`./app.css`]
})
export class App {
    showForm = false;

    cancel() {
        this.showForm = false; // 💫 hide when Cancel clicked
    }
}

