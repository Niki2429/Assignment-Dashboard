import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { StoreService } from '../../services/store.service';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  categories$: Observable<Category[]>;

  constructor(public store: StoreService) {
    this.categories$ = this.store.categoriesObs;
  }
}
