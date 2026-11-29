import { Component } from '@angular/core';

@Component({
  selector: 'app-catalogue-produit',
  styleUrl: './catalogue-produit.scss',
  templateUrl: './catalogue-produit.html',
})
export class CatalogueProduit {
  products = [
    { id: 1, name: 'Wireless Headphones', price: 59.99 },
    { id: 2, name: 'Smart Watch', price: 129.99 },
    { id: 3, name: 'Bluetooth Speaker', price: 39.99 },
  ];
}
