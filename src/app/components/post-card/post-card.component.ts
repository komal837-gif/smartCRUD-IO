import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/models/post';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';


@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input() postObj!:Ipost;
@Output() emitRemoveId:EventEmitter<number> = new EventEmitter<number>()
@Output() emitEditObj:EventEmitter<Ipost> = new EventEmitter<Ipost>()

  constructor(private matDialog:MatDialog) { }

  ngOnInit(): void {
  }

  onRemove(post:Ipost){
    let matConfing = new MatDialogConfig()
    matConfing.width='500px'
    matConfing.disableClose=true
    matConfing.data=`Are you sure, you want to remove this post with id ${post.id}`
    let matDialogRef = this.matDialog.open(GetConfirmComponent,matConfing)
    matDialogRef.afterClosed().subscribe(flag=>{
      if(flag){
        this.emitRemoveId.emit(post.id)
      }
    })
  }

  onEdit(post:Ipost){
    this.emitEditObj.emit(post)
  }

}
