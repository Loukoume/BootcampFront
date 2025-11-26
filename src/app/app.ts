import { Component, signal } from '@angular/core';
import {Button} from 'primeng/button';
import {FormsModule} from '@angular/forms';
import {Client} from './shared/model/Client';
import {CompteBancaire} from './shared/model/CompteBancaire';
import {FloatLabel} from 'primeng/floatlabel';
import {InputText} from 'primeng/inputtext';
import {Select} from 'primeng/select';
import {Dialog} from 'primeng/dialog';
import {EditeClientComponent} from './component/edite-client.component/edite-client.component';
import {
  DisplayCompteBancaireComponent
} from './component/display-compte-bancaire-component/display-compte-bancaire-component';

@Component({
  selector: 'app-root',
  imports: [
    Button,
    FormsModule,
    FloatLabel,
    InputText,
    Select,
    Dialog,
    EditeClientComponent,
    DisplayCompteBancaireComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title:string="Ajouter un nouveau compte";
  nomClient:string="KODJO";
  active:boolean=true

  afficher() {
    this.nomClient="AFI"
  }

  client:Client={
    idClient:1,
    nom:"AMINA",
    prenom:"AWIME",
    telephone:"+22902431021",
    email:"exemple@gmail.com"
  };
  client2:Client={
    idClient:2,
    nom:"ATASSA",
    prenom:"KASONGO",
    telephone:"+22902431021",
    email:"exemple@gmail.com"
  };
  clients:Client[]=[this.client,this.client2]
  compteBancaires:CompteBancaire[] = [];

  comptBancaire:CompteBancaire={}
  editeClient: boolean=false;

  nouveauClien() {
   this.editeClient = true;
  }

  saveCompte() {
    if(this.comptBancaire){
      this.compteBancaires.push({...this.comptBancaire})
      this.comptBancaire={}
    }
  }

  addClient(event: Client) {
    this.client=event;
    this.editeClient = false;
    this.clients.push(this.client);
  }
}
