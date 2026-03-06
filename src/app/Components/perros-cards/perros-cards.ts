import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-perros-list',
  standalone: false,
  templateUrl: './perros-cards.html',
  styleUrl: './perros-cards.scss',
})
export class PerrosCards{
@Input() perros: string[]=[];
}
