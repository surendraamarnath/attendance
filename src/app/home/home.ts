import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  total: number | null = null;
  attended: number | null = null;
  na: number | null = null;
  targetPercent: number = 75;
  result: string = '';

  calculate() {
    const total = this.total ?? 0;
    const attended = this.attended ?? 0;
    const na = this.na ?? 0;

    if (!total || attended < 0 || attended > total || na > total) {
      this.result = 'Enter valid values.';
      return;
    }

    const effectiveTotal = total - na;

    if (effectiveTotal <= 0) {
      this.result = 'Effective total invalid.';
      return;
    }

    const percentage = (attended / effectiveTotal) * 100;
    const required = this.targetPercent / 100;
    let message = '';
    let statusClass = '';

    if (percentage >= this.targetPercent) {
      statusClass = 'safe';
      const bunk = Math.floor((attended / required) - effectiveTotal);
      message = `You can bunk <b>${bunk > 0 ? bunk : 0}</b> classes safely.`;
    } else {
      statusClass = 'danger';
      const numerator = (required * effectiveTotal) - attended;
      const x = Math.ceil(numerator / (1 - required));
      message = `You must attend <b>${x}</b> more consecutive classes to reach ${this.targetPercent}%.`;
    }

    this.result = `
      Current Attendance: <b>${percentage.toFixed(2)}%</b><br>
      Target: <b>${this.targetPercent}%</b><br>
      <span class="${statusClass}">${message}</span>
    `;
  }
}
