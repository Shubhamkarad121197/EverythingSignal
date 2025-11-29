import { JsonPipe } from '@angular/common';
import { Component, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-signal-everything',
  standalone: true,
  imports: [FormsModule,JsonPipe],
  templateUrl: './signal-everything.component.html',
  styleUrl: './signal-everything.component.scss'
})
export class SignalEverythingComponent {

  //Signal Created 
  courseName=signal('Angular');
  topic=signal<string>('Signal')
  courseDuration=signal<string>('2 Months')
  cityList=signal<string[]>(['pune','Mumbai',"Nashik"])
  stateList:Signal<string[]>=signal<string[]>(['Maharashtra','Punjab','Goa'])

  employeeObj=signal<any>({name:'Shubham',age:'28',designation:'Developer'})

  cityName:string='';

  constructor(){
    const course_name=this.courseName()
    console.log(course_name)
  }

  changeCourse(){
    this.courseName.set("React")
  }
  changeArray(){
    this.cityList.set(['Thane','Nashik','Belapur'])
  }
  addCity(){
    this.cityList.update((oldCity)=>[...oldCity,this.cityName])
  }

  changeFormValues(event:any,feildName:string){
    const value=event.target.value;
    console.log(feildName)
    this.employeeObj.update(oldObj=>({...oldObj,[feildName]:value}))

  }

}
