import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonBadge  
} from '@ionic/angular/standalone';
import { ProductService } from 'src/app/services/product-service/product-service';
import { CartModalShopComponent } from 'src/app/components/cart-modal-shop/cart-modal-shop.component';


@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.component.html',
  styleUrls: ['./page-header.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonIcon,
    IonBadge
  ],
  providers: [ModalController]
})
export class PageHeaderComponent {
  @Input() title: string = '';

  constructor(
    public productService: ProductService,
    private modalController: ModalController
  ) { }

  async openCartModal(): Promise<void> {
    const modal = await this.modalController.create({
      component: CartModalShopComponent,
      cssClass: 'cart-modal-class',
      initialBreakpoint: 0.8,
    });
    await modal.present();
  }
}
