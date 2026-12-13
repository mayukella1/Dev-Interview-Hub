import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, startWith } from 'rxjs';

@Component({
  selector: 'app-filter',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent implements OnInit {
  technologyCotrol = new FormControl('');
  expLevelControl = new FormControl('');
  outcomeControl = new FormControl('');

  @Output() filtredData = new EventEmitter();


  ngOnInit(): void {
    combineLatest([
      this.technologyCotrol.valueChanges.pipe(startWith('')),
      // this.expLevelControl.valueChanges.pipe(startWith('')),
      this.outcomeControl.valueChanges.pipe(startWith(''))
    ]).subscribe(([tech, outcome]) => {
      // console.log(tech);
      // console.log(exp);
      // console.log(outcome);
      this.filtredData.emit({
        technology: tech,
        // experience: exp,
        outcome: outcome
      });

    })
  }
  onTechnologyChange(event: MatSelectChange): void {
    console.log('Selected technology:', event.value);
  }

  clearFilter() {
    this.technologyCotrol.reset('');
    this.outcomeControl.reset('');

  }
}
