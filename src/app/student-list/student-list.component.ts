import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { StudentFormComponent } from '../student-form/student-form.component';
import { Student } from '../models/student';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule, StudentFormComponent],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent {
  students: Student[] = [];
  showForm = false;
  editingStudent: Student | null = null;
  showAddForm() {
    this.showForm = true;
    this.editingStudent = null;
  }
  hideForm() {
    this.showForm = false;
    this.editingStudent = null;
  }
  addNewStudent(newStudent: Student) {
    this.students.push({...newStudent});
    this.hideForm();
  }
  editStudent(student: Student) {
  this.editingStudent = { ...student };    
  this.showForm = true;
  }
  updateStudent(updatedStudent: Student) {
    if (this.editingStudent) {
      const index = this.students.findIndex(s => 
        s.name === this.editingStudent!.name &&
        s.gender === this.editingStudent!.gender &&
        s.department === this.editingStudent!.department
      );

      if (index !== -1) {
        this.students[index] = { ...updatedStudent };
        this.hideForm();
      }
    }
  }
 
}
