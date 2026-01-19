
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from 'src/app/models/post';


@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit,OnChanges {
@ViewChild ('PostForm') postForm !: NgForm;
isInEditMode:boolean=false;
@Output() emitNewPost:EventEmitter<Ipost> = new EventEmitter<Ipost>()
@Output() emitUpdatedObj:EventEmitter<Ipost> = new EventEmitter<Ipost>()
@Input() editObj!:Ipost;
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes ['editObj'] ['currentValue'] ){
      this.isInEditMode=true;
      this.postForm.form.patchValue(changes['editObj'] ['currentValue'])
    }
  }

  onPostAdd(){
    let postObj:Ipost={
      ...this.postForm.value,
      id:Date.now()
    }
    this.postForm.reset()
    this.emitNewPost.emit(postObj)
  }

  onUpdate(){
    let updatedObj:Ipost={
      ...this.postForm.value,
      id:this.editObj.id
    }
    this.postForm.reset()
    this.isInEditMode=false
    this.emitUpdatedObj.emit(updatedObj)
  }

}
