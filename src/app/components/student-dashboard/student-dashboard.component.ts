import { Component, OnInit } from '@angular/core';
import { students } from 'src/app/consts/student';
import { Istudent } from 'src/app/models/student';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  studentArr:Array<Istudent> = students
 editStudent!:Istudent;

  constructor(private _snack:SnackbarService) { }

  ngOnInit(): void {
  }

  getNewStudent(std:Istudent){
    this.studentArr.push(std)
    this._snack.showSuccessMsg(`The student with id ${std.id} is added successfully!!`)
  }

  getRemoveId(id:string){
    let getIndex = this.studentArr.findIndex(std=> std.id === id)
    this.studentArr.splice(getIndex,1)
    this._snack.showSuccessMsg(`The student with id ${id} is removed successfully!!`)
  }

  getEditStd(std:Istudent){
    this.editStudent=std;
  }

  getUpdatedObj(std:Istudent){
    let getIndex = this.studentArr.findIndex(s=> s.id === std.id)
    this.studentArr[getIndex] = std;
    this._snack.showSuccessMsg(`The Student with id ${std.id} is updated successfully!!`)
  }

}
