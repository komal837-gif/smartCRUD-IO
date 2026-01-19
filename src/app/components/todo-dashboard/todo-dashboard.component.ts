import { Component, OnInit } from '@angular/core';
import { todo } from 'src/app/consts/todo';
import { Itodo } from 'src/app/models/todo';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  todoArr:Array<Itodo> = todo
  editTodo!:Itodo;
  constructor(private _snack:SnackbarService) { }

  ngOnInit(): void {
  }

  getTodo(todo:Itodo){
    this.todoArr.unshift(todo)
    this._snack.showSuccessMsg(`The todoItem with Id ${todo.todoId} is added successfully!!`)
  }

  getRemoveId(id:string){
    let getIndex = this.todoArr.findIndex(todo=> todo.todoId === id)
    this.todoArr.splice(getIndex,1)
    this._snack.showSuccessMsg(`The todo item with id ${id} is removed successfully!!`)
  }

  getEditTodo(todo:Itodo){
    this.editTodo=todo;
  }

  getUpdatedTodo(todo:Itodo){
    let getIndex = this.todoArr.findIndex(t=> t.todoId === todo.todoId)
    this.todoArr[getIndex] = todo;
    this._snack.showSuccessMsg(`The todoItem with id ${todo.todoId} is updated successfully!!`)
  }

  trackById(index:number,todo:Itodo){
    return todo.todoId;
  }

}
