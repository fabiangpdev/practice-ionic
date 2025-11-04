import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from 'src/types/types';
import { firstValueFrom } from 'rxjs'

@Injectable({
  providedIn: 'root'
})

export class ProductService {

  public products: Product[] = []
  public productsCarToShop: Product[] = []
  public productsCreate: Product[] = []
  private http: HttpClient = inject(HttpClient)

  async getCreateProducts() {
    return this.productsCreate
  }

  async getProducts(limit: string): Promise<Product[]> {
    try {

      if (this.products.length > 0) {
        return this.products;
      }

      const response = await firstValueFrom(this.http.get<{ products: Product[] }>(`https://dummyjson.com/products?limit=${limit}&select=title,price,description,category,images,brand`))

      this.products = response.products

      return this.products

    } catch (error) {
      throw new Error('Failed to fetch products');
    }
  }

  async addNewProduct(product: Omit<Product, 'id'>): Promise<Product> {
    const newProduct = { id: this.productsCreate.length + 1, ...product }

    this.productsCreate.unshift(newProduct);

    return newProduct;
  }

  async addProductToCart(product: Product): Promise<void> {
    this.productsCarToShop.push(product)
  }
}
