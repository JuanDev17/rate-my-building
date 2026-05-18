import { Component } from '@angular/core';
import { Maps } from '../../components/maps/maps';
import { Card } from '../../components/cards/card';

@Component({
  selector: 'app-buildings',
  imports: [Maps, Card],
  templateUrl: './buildings.html',
  styleUrl: './buildings.scss',
})
export class Buildings {}
