import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from 'src/app/models/student';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {
isInEditMode:boolean=false;
@Input() editStd !: Istudent;
@ViewChild ('studentForm') studentForm!:NgForm;
@Output() emitNewStudent:EventEmitter<Istudent> = new EventEmitter<Istudent>()
@Output() emitUpdatedObj:EventEmitter<Istudent> = new EventEmitter<Istudent>()

  constructor(private _uuid:UuidService) { }

  ngOnInit(): void {
  }
   
  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['editStd'] ['currentValue']){
      this.isInEditMode=true;
      this.studentForm.form.patchValue(changes['editStd'] ['currentValue'])
    }
  }

  onStudentAdd(){
   if(this.studentForm.valid){
     let studentObj:Istudent={
      ...this.studentForm.value,
      id:this._uuid.uuid()
    }
    this.studentForm.reset()
    this.emitNewStudent.emit(studentObj)
   }
  }

  onUpdate(){
    if(this.studentForm.valid){
      let updatedObj:Istudent={
      ...this.studentForm.value,
      id:this.editStd.id
    }

    this.isInEditMode=false
    this.studentForm.reset()
    this.emitUpdatedObj.emit(updatedObj)
  }

    }
}
