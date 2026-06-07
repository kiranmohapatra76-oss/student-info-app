import { Component } from '@angular/core';
import { Student } from './student.model';

@Component({
  selector: 'app-student',
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})
export class StudentComponent {
  student: Student = {
    name: 'John Doe',
    email: 'john@gmail.com',
    course: 'Angular',
    mobileNumber: '+1234567890'
  };
}