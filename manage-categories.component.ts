import { Component } from '@angular/core';
import { StoreService } from '../../services/store.service';
import { Widget } from '../../models/widget.model';

@Component({
  selector: 'app-manage-categories',
  templateUrl: './manage-categories.component.html',
  styleUrls: ['./manage-categories.component.css']
})
export class ManageCategoriesComponent {
  categories$ = this.store.categoriesObs;
  widgets$ = this.store.widgetsObs;

  newCategoryName = '';
  selectedCategoryId: string | null = null;
  search = '';

  constructor(public store: StoreService) {}

  createCategory() {
    if (this.newCategoryName.trim()) {
      this.store.addCategory(this.newCategoryName.trim());
      this.newCategoryName = '';
    }
  }

  toggleWidget(categoryId: string, widgetId: string) {
    this.store.toggleWidgetInCategory(categoryId, widgetId);
  }
}
