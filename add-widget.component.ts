import { Component, EventEmitter, Input, Output } from '@angular/core';
import { StoreService } from '../../services/store.service';

@Component({
  selector: 'app-add-widget',
  templateUrl: './add-widget.component.html',
  styleUrls: ['./add-widget.component.css']
})
export class AddWidgetComponent {
  @Input() categoryId!: string;
  @Output() close = new EventEmitter<void>();

  name = '';
  text = '';

  constructor(private store: StoreService) {}

  submit() {
    if (!this.name.trim()) return;
    this.store.addWidgetToCategory(this.categoryId, this.name.trim(), this.text.trim() || 'Random text');
    this.name = '';
    this.text = '';
    this.close.emit();
  }
}
