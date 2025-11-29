import { HttpClient } from '@angular/common/http';
import { Component, computed, effect, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-effects',
  standalone: true,
  imports: [],
  templateUrl: './effects.component.html',
  styleUrl: './effects.component.scss'
})
export class EffectsComponent {

  // Input using signal
  alertTitle = input<string>('');

  // Output using signal
  onClose = output<string>();

  // Signals for form values
  fName = signal('');
  mName = signal('');
  lName = signal('');

  // Computed signal
  fullName = computed(() => `${this.fName()} ${this.mName()} ${this.lName()}`);

  constructor() {

    effect(() => {
      console.log("Effect Triggered:", this.fName(), this.mName(), this.lName());
    });
  }

  ngOnInit(): void {
    // Convert API Observable → Signal
    // const userList = toSignal(
    //   this.http.get<any[]>("https://jsonplaceholder.typicode.com/users"),
    //   { initialValue: [] }
    // );

    // console.log("User API Signal =>", userList());
  }

  // Update selected field
  changeFormValue(event: any, field: any) {
    field.set(event.target.value);
  }

}
