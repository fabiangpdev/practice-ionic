import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonTitle } from '@ionic/angular/standalone';
import { Product } from 'src/types/types';
import { ProductService } from 'src/app/services/product-service/product-service';
import { ProductCardComponent } from 'src/app/components/product-card/product-card.component';
import { ProductCreateComponent } from 'src/app/components/product-create/product-create.component';
import { PageHeaderComponent } from 'src/app/components/page-header/page-header.component';


@Component({
  selector: 'app-create-product',
  templateUrl: './create-product.page.html',
  styleUrls: ['./create-product.page.scss'],
  standalone: true,
  imports: [IonContent, IonTitle, CommonModule, FormsModule, ProductCardComponent, ProductCreateComponent, PageHeaderComponent]
})
export class CreateProductPage {

  public products!: Product[]

  constructor(
    public readonly productService: ProductService
  ) { 
    this.getProducts()
  }

  async getProducts(): Promise<void> {
    this.products = await this.productService.getCreateProducts();
  }

  async addNewProduct(product: Omit<Product, 'id'>): Promise<void> {
    await this.productService.addNewProduct(product)
    this.products = this.productService.productsCreate
  }
}
