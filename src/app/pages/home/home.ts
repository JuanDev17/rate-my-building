import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navigation } from '../../components/navigation/navigation';
import { Card } from '../../components/cards/card';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Card],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  navigateToMap = {
    dashboard: '/dashboard',
    buildings: '/buildings',
    complaints: '/complaints',
    resources: '/resources'
  }

  




}
