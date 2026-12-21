
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductType } from '../../types/ProductType';
import { productData } from './productModel';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  activatedRouted = inject(ActivatedRoute);

  paramsId: number = 0;

  productDetails: ProductType | undefined;

  constructor() {

    this.paramsId = Number(
      this.activatedRouted.snapshot.paramMap.get('id')
    );

    this.productDetails = productData.find(
      (item: ProductType) => item.id === this.paramsId
    );

  }
}
