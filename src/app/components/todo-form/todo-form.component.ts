import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/models/todo';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit,OnChanges {
  @ViewChild ('todoForm') todoForm!:NgForm;
  @Output() emitTodoObj:EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitUpdatedObj:EventEmitter<Itodo> = new EventEmitter<Itodo>()
  isInEditMode:boolean=false;
  @Input() editObj!:Itodo;

  constructor(private _uuid:UuidService) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['editObj'] ['currentValue']){
      this.isInEditMode=true;
      this.todoForm.form.patchValue(changes['editObj'] ['currentValue'])
    }
  }

  onTodoAdd(){

    if(this.todoForm.valid){
      let todoObj:Itodo={
      ...this.todoForm.value,
      todoId:this._uuid.uuid()
    }
    this.todoForm.reset()
    this.emitTodoObj.emit(todoObj)
   }
  }


  onUpdate(){
   if(this.todoForm.valid){
     let UpdatedObj:Itodo={
      ...this.todoForm.value,
      todoId:this.editObj.todoId
    }

    this.todoForm.reset()
    this.isInEditMode=false;
    this.emitUpdatedObj.emit(UpdatedObj)
  }

   }
}
