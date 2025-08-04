
import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

interface Artisan{name:string;rating:number;specialty:string;location:string;id:number;category:string}

@Component({
  selector: 'app-artisan-list',
  templateUrl: './artisan-list.component.html',
  imports:[CommonModule],
  styleUrls: ['./artisan-list.component.scss'],

})
export class ArtisanListComponent {
  name: string | undefined;
 
  artisans:Artisan[]= [];

  found:Artisan[]= [];
  constructor(private router: Router,private route: ActivatedRoute) {}
  
  ngOnInit(){this.name = this.route.snapshot.params['name'];
    this.artisans = [
      {
        name: 'Artisan 1',
        rating: 5,
        specialty: 'Maçon',
        location: 'Paris',
        id: 1,
        category:'batiment',
      },
      {
        name: 'Artisan 2',
        rating: 4,
        specialty: 'Charpentier',
        location: 'Lyon',
        id: 2,
        category:'batiment'
      },
      {
        name: 'Artisan 3',
        rating: 4,
        specialty: 'Plombier',
        location: 'Marseille',
        id: 3,
        category:'batiment'
      },
      {
        name: 'Artisan 4',
        rating: 4,
        specialty: 'Aide à domicile',
        location: 'Marseille',
        id: 3,
        category:'services'
      },
      {
        name: 'Artisan 5',
        rating: 4,
        specialty: 'Assistant maternel ',
        location: 'Paris',
        id: 3,
        category:'services'
      },
      {
        name: 'Artisan 6',
        rating: 4,
        specialty: 'Coiffeur',
        location: 'Lyon',
        id: 3,
        category:'services'
      },
      {
        name: 'Artisan 7',
        rating: 4,
        specialty: 'Technicien de usinage ',
        location: 'Lyon',
        id: 3,
        category:'fabrication'
      },
      {
        name: 'Artisan 8',
        rating: 4,
        specialty: 'Contrôleur qualité',
        location: 'Lyon',
        id: 3,
        category:'fabrication'
      },
      {
        name: 'Artisan 9',
        rating: 4,
        specialty: 'Gestionnaire de stocks',
        location: 'Lyon',
        id: 3,
        category:'fabrication'
      },
      {
        name: 'Artisan 10',
        rating: 4,
        specialty: 'Cuisinier ',
        location: 'Lyon',
        id: 3,
        category:'alimentation'
      },
      {
        name: 'Artisan 11',
        rating: 4,
        specialty: 'Boucher',
        location: 'Lyon',
        id: 3,
        category:'alimentation'
      },
      {
        name: 'Artisan 12',
        rating: 4,
        specialty: 'Boulanger',
        location: 'Lyon',
        id: 3,
        category:'alimentation'
      },
    ];
   console.log(this.name);
  const result = this.artisans.filter((element) => element.category ==this.name);
  this.found=result?result:[];
   console.log(this.found);
  }

  goToProfile(artisan: any) {
    this.router.navigate(['/artisan', artisan.id]);

  }
  envoyerMessage() {alert("OK")}
}

