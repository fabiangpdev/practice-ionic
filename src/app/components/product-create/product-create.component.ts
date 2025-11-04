import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule, FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonList, IonItem, IonInput, IonButton, IonTitle } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  images: string[];
  brand: string;
}

@Component({
  selector: 'app-product-create',
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.scss'],
  imports: [IonList, IonItem, IonInput, IonButton, FormsModule, IonTitle, ReactiveFormsModule, CommonModule],
  standalone: true
})
export class ProductCreateComponent {

  @Output() newProductEvent = new EventEmitter<Omit<Product, 'id'>>();
  formProduct: FormGroup = new FormGroup({});

  constructor(private formBuilder: FormBuilder) {
    this.formProduct = this.formBuilder.group({
      title: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      description: ['', Validators.required],
      category: ['', Validators.required],
      images: [[], Validators.required],
      brand: ['', Validators.required]
    });

  }

  get elements() {
    return this.formProduct.controls;
  }

  sendInfo() {
    if (this.formProduct.invalid) {
      return;
    }
    
    this.newProductEvent.emit(this.formProduct.value);
  }
}
