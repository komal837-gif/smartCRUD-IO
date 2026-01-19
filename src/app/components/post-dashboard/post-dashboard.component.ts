import { Component, OnInit } from '@angular/core';
import { Posts } from 'src/app/consts/post';
import { Ipost } from 'src/app/models/post';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
 
  postArr:Array<Ipost> = Posts;
  editPost!:Ipost;
  constructor(private _snack:SnackbarService) { }

  ngOnInit(): void {
  }

  getPost(post:Ipost){
    this.postArr.unshift(post)
    this._snack.showSuccessMsg(`The post with id ${post.id} is added successfully!!`)
  }

  getRemoveId(id:number){
    let getIndex = this.postArr.findIndex(post=>post.id === id)
    this.postArr.splice(getIndex,1)
    this._snack.showSuccessMsg( `The post with id ${id} is removed successfully!!!`)
  }

  getEditObj(post:Ipost){
    this.editPost = post;
  }

  getUpdatedObj(post:Ipost){
    let getIndex = this.postArr.findIndex(p=>p.id === post.id)
    this.postArr[getIndex] = post;
    this._snack.showSuccessMsg(`The post with id ${post.id} is upddated successfully!!`)
  }

  trackById(index:number,post:Ipost){
    return post.id;
  }

}
