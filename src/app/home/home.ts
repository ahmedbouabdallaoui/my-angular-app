import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Aside } from '../aside/aside';
import { Footer } from '../footer/footer';
import { CatalogueProduit } from '../catalogue-produit/catalogue-produit';

@Component({
  imports: [Header, Aside, Footer, CatalogueProduit],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
