import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Subscription, combineLatest } from 'rxjs';
import { Category } from '../../models/category.model';
import { StoreService } from '../../services/store.service';
import { Widget } from '../../models/widget.model';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit, OnDestroy {
  @Input() category!: Category;
  widgets: Widget[] = [];
  sub!: Subscription;
  show = false;

  constructor(private store: StoreService) {}

  ngOnInit() {
    this.sub = combineLatest([this.store.categoriesObs, this.store.widgetsObs]).subscribe(() => {
      // snapshot-based filter
      const widgets = (this.store as any).widgets$.value as Widget[];
      this.widgets = widgets.filter((w: Widget) => this.category?.widgetIds.includes(w.id));
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  removeWidget(id: string) {
    this.store.removeWidget(id);
  }
}
