import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StoreService } from './services/store.service';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-root">
      <header class="app-header">
        <h1>Angular Dynamic Dashboard</h1>
      </header>

      <main class="app-main">
        <app-dashboard></app-dashboard>
        <app-manage-categories></app-manage-categories>
      </main>
    </div>
  `,
  styles: [
    `.app-main{display:flex;gap:20px;padding:20px}.app-header{padding:10px 20px;background:#2b6cb0;color:white}`
  ]
})
export class AppComponent implements OnInit {
  constructor(private http: HttpClient, private store: StoreService) {}

  ngOnInit() {
    this.http.get('/assets/dashboard.json').subscribe((json: any) => this.store.initFromJson(json));
  }
}
