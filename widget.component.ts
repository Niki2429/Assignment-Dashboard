import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Widget } from '../../models/widget.model';

@Component({
  selector: 'app-widget',
  templateUrl: './widget.component.html',
  styleUrls: ['./widget.component.css']
})
export class WidgetComponent {
  @Input() widget!: Widget;
  @Output() remove = new EventEmitter<string>();

  onRemove() {
    this.remove.emit(this.widget.id);
  }
}
