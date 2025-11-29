import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-computed-signal',
  standalone: true,
  imports: [],
  templateUrl: './computed-signal.component.html',
  styleUrl: './computed-signal.component.scss'
})
export class ComputedSignalComponent {

  fName=signal('');
  mName=signal('');
  lName=signal('');

  fullName=computed(()=>this.fName()+' '+this.mName()+" "+this.lName())


  updateFName(event:any){
    this.fName.set(event.target.value)

  }
    updateMName(event:any){
    this.mName.set(event.target.value)

  }
     updateLName(event:any){
    this.lName.set(event.target.value)

  }


}
