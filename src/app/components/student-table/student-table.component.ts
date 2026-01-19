import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istudent } from 'src/app/models/student';
import { UuidService } from 'src/app/services/uuid.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit{
  @Input() student:Array<Istudent> = [];
  @Output() emitRemoveId:EventEmitter<string> = new EventEmitter<string>() 
  @Output() emitEditStd:EventEmitter<Istudent> = new EventEmitter<Istudent>()


  constructor(private _uuid:UuidService,
 private _matDialog:MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(std:Istudent){

   let matConfig = new MatDialogConfig()
   matConfig.width='500px'
   matConfig.disableClose=true
   matConfig.data=`Are you sure you want to remove this student with id ${std.id}`
   let matDialogRef = this._matDialog.open(GetConfirmComponent,matConfig)
   matDialogRef.afterClosed().subscribe(flag=>{
    if(flag){
      this.emitRemoveId.emit(std.id)
    }
   })
  }

  onEdit(std:Istudent){
    this.emitEditStd.emit(std)
  }

  trackById(index:number,std:Istudent){
    return std.id;
  }

}
