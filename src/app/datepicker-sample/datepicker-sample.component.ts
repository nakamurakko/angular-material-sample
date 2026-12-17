import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

/**
 * Datepicker のサンプル。
 */
@Component({
  imports: [
    FormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  selector: 'app-datepicker-sample',
  styleUrl: './datepicker-sample.component.css',
  templateUrl: './datepicker-sample.component.html',
  providers: [
    provideNativeDateAdapter(),
    { provide: MAT_DATE_LOCALE, useValue: 'ja-JP' },
  ],
})
export class DatepickerSampleComponent {

  public selectedDate = model<Date>();

}
