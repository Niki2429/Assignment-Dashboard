import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Category } from '../models/category.model';
import { Widget } from '../models/widget.model';

@Injectable({ providedIn: 'root' })
export class StoreService {
  private STORAGE_KEY = 'angular_dashboard_state_v1';

  private categories$ = new BehaviorSubject<Category[]>([]);
  private widgets$ = new BehaviorSubject<Widget[]>([]);

  categoriesObs = this.categories$.asObservable();
  widgetsObs = this.widgets$.asObservable();

  constructor() {}

  initFromJson(payload: { categories: Category[]; widgets: Widget[] }) {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.categories$.next(parsed.categories || []);
        this.widgets$.next(parsed.widgets || []);
        return;
      } catch (e) {
        console.warn('Failed to parse saved state, using JSON file.');
      }
    }

    this.categories$.next(payload.categories || []);
    this.widgets$.next(payload.widgets || []);
    this.saveToStorage();
  }

  private saveToStorage() {
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify({ categories: this.categories$.value, widgets: this.widgets$.value })
    );
  }

  addCategory(name: string) {
    const id = 'cat' + Date.now();
    const categories = [...this.categories$.value, { id, name, widgetIds: [] }];
    this.categories$.next(categories);
    this.saveToStorage();
  }

  removeCategory(categoryId: string) {
    const categories = this.categories$.value.filter(c => c.id !== categoryId);
    this.categories$.next(categories);
    this.saveToStorage();
  }

  addWidgetToCategory(categoryId: string, name: string, text: string) {
    const id = 'w' + Date.now();
    const widget: Widget = { id, name, text };
    this.widgets$.next([...this.widgets$.value, widget]);

    const categories = this.categories$.value.map(c =>
      c.id === categoryId ? { ...c, widgetIds: [...c.widgetIds, id] } : c
    );
    this.categories$.next(categories);
    this.saveToStorage();
  }

  removeWidget(widgetId: string) {
    this.widgets$.next(this.widgets$.value.filter(w => w.id !== widgetId));
    const categories = this.categories$.value.map(c => ({ ...c, widgetIds: c.widgetIds.filter(id => id !== widgetId) }));
    this.categories$.next(categories);
    this.saveToStorage();
  }

  toggleWidgetInCategory(categoryId: string, widgetId: string) {
    const categories = this.categories$.value.map(c => {
      if (c.id !== categoryId) return c;
      const present = c.widgetIds.includes(widgetId);
      return { ...c, widgetIds: present ? c.widgetIds.filter(id => id !== widgetId) : [...c.widgetIds, widgetId] };
    });
    this.categories$.next(categories);
    this.saveToStorage();
  }

  searchWidgets(query: string) {
    const q = query?.trim().toLowerCase() || '';
    if (!q) return this.widgets$.value;
    return this.widgets$.value.filter(w => w.name.toLowerCase().includes(q) || w.text.toLowerCase().includes(q));
  }
}
