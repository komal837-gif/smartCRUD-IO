import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Iproduct } from 'src/app/models/product';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';


@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.scss']
})
export class ProductTableComponent implements OnInit {
 @Input() prod:Array<Iproduct> = []
 @Output() emitRemoveId:EventEmitter<string> = new EventEmitter<string>()
 @Output() emitEditObj:EventEmitter<Iproduct> = new EventEmitter<Iproduct>()
  constructor(private matDialog:MatDialog) { }

  ngOnInit(): void {
  }

  trackById(index:number,prod:Iproduct){
    return prod.id;
  }

  onRemove(prod:Iproduct){
    let matConfig = new MatDialogConfig()
    matConfig.width='500px'
    matConfig.disableClose=true
    matConfig.data=`Are you sure you want to remove this product of id ${prod.id} is removed successfully!!`
    let matDialogRef = this.matDialog.open(GetConfirmComponent)
    matDialogRef.afterClosed().subscribe(flag=>{
      if(flag){
        this.emitRemoveId.emit(prod.id)
      }
    })
  }

  onEdit(prod:Iproduct){
    this.emitEditObj.emit(prod)
  }

}
