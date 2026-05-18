import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-review-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, CommonModule, MatRadioModule, MatInputModule, 
    MatButtonModule
  ],
  templateUrl: './review-form.html',
  styleUrl: './review-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewForm {

  @Input() buildingId: number = 0; 

  stars = [1, 2, 3, 4, 5];
  hoverRating = 0;

  form = new FormGroup({
    rating: new FormControl(0, [Validators.required]),
    comment: new FormControl(''),
    houseType: new FormControl(''),
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email])

    
  })

onSubmit() {
  if (this.form.invalid) {
    this.form.markAsTouched();
    return;
  }
}

setRating(value: number) {
  this.form.get('rating')?.setValue(value);
  this.form.get('rating')?.markAsTouched();
}



}
