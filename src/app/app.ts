import { Component, OnInit, signal } from '@angular/core';
import { perrosService } from './Servicios/servicio';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit{
public listaPerros: string[]= [];
constructor(private PerrosService: perrosService){}
ngOnInit(): void {

      }
    })
}
}
