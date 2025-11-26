import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Button} from 'primeng/button';
import {FloatLabel} from 'primeng/floatlabel';
import {InputText} from 'primeng/inputtext';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Select} from 'primeng/select';
import {Client} from '../../shared/model/Client';

@Component({
  selector: 'app-edite-client',
  imports: [
    Button,
    FloatLabel,
    InputText,
    ReactiveFormsModule,
    Select,
    FormsModule
  ],
  templateUrl: './edite-client.component.html',
  styleUrl: './edite-client.component.css',
})
export class EditeClientComponent {
  title: string="Nouveau client";

  @Input() client: Client={};
  @Output() edit = new EventEmitter<Client>();

  saveEvent() {
    if(this.client?.nom&&this.client.nom!==""&&this.client?.prenom&&this.client.prenom!==""){
      this.edit.emit(this.client);
    }else {
      alert("Veuillez renseigner tous les champs");
    }
  }
}
