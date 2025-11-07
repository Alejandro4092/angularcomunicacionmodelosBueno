import { Component, ViewChild, ElementRef,OnInit } from '@angular/core';
import { Comic } from '../../models/comic';
import { ServiceComics } from '../../../services/service.comics';
@Component({
  selector: 'app-libreria',
  standalone: false,
  templateUrl: './libreria-component.html',
  styleUrls: ['./libreria-component.css'],
  providers:[ServiceComics]

})
export class LibreriaComponent implements OnInit{
  @ViewChild("cajatitulo") cajaTitulo!: ElementRef;
  @ViewChild("cajadescripcion") cajaDescripcion!: ElementRef;
  @ViewChild("cajaimagen") cajaImagen!: ElementRef;
  public comics!: Array<Comic>;
  public comicFavorito!: Comic;

  createComic(): void {
    let titulo = this.cajaTitulo.nativeElement.value;
    let descripcion = this.cajaDescripcion.nativeElement.value;
    let imagen = this.cajaImagen.nativeElement.value;
    let comicNew = new Comic(titulo, imagen, descripcion);
    this.comics.push(comicNew);
  } 

  seleccionarFavorito(favorito: Comic): void{
    this.comicFavorito = favorito;
  }

  deleteComic(index: number){
    this.comics.splice(index, 1);
  }

  constructor(private _service:ServiceComics) {
  
  
}
  ngOnInit(): void {
    // Load comics from the service when the component initializes
    this.comics = this._service.getComics();


    

  }
}
