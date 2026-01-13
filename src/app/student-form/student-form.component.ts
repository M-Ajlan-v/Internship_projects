import { FormsModule } from '@angular/forms';
import { Component, Output, EventEmitter, Input } from '@angular/core';
import { Student } from '../models/student';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent {
  @Input() studentToEdit: Student | null = null;
  student = {
    name: '',
    gender: 'Male',
    department: ''
  };
  @Output() cancel = new EventEmitter(); 
  @Output() studentAdded = new EventEmitter<Student>(); 
  @Output() studentUpdated = new EventEmitter<Student>();
  
  ngOnChanges() {
    if(this.studentToEdit) {
      this.student = { ...this.studentToEdit };
    }else {
      this.student = {
        name: '',
        gender: 'Male',
        department: ''
      };
    }
  }

  save() {
    if (this.studentToEdit) {
      this.studentUpdated.emit(this.student);
    } else {
      this.studentAdded.emit(this.student);
    }
  }
}
  