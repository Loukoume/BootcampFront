import {Component, Input} from '@angular/core';
import {CompteBancaire} from '../../shared/model/CompteBancaire';
import {DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-display-compte-bancaire',
  imports: [
    DecimalPipe
  ],
  templateUrl: './display-compte-bancaire-component.html',
  styleUrl: './display-compte-bancaire-component.css',
})
export class DisplayCompteBancaireComponent {
   @Input() compteBancaire?:CompteBancaire;

}
