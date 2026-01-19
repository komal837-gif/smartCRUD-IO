import { Component, OnInit } from '@angular/core';
import { products } from 'src/app/consts/product';
import { Iproduct } from 'src/app/models/product';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
 productsArr:Array<Iproduct> = products
 editObj!:Iproduct;
  constructor(private _snack:SnackbarService) { }

  ngOnInit(): void {
  }

  getNewProd(prod:Iproduct){
    this.productsArr.push(prod)
    this._snack.showSuccessMsg(`The product with id ${prod.id} is added successfully!!!`)
  }

  getRemoveId(id:string){
    let getIndex = this.productsArr.findIndex(prod=>prod.id === id)
    this.productsArr.splice(getIndex,1)
    this._snack.showSuccessMsg(`The product with id ${id} is removed successfully!!`)
  }

  getEditObj(prod:Iproduct){
    this.editObj=prod;
  }

  getUpdatedObj(prod:Iproduct){
    let getIndex= this.productsArr.findIndex(p=>p.id === prod.id)
    this.productsArr[getIndex] = prod;
    this._snack.showSuccessMsg( `The product with id ${prod.id} is updated successfully!!`)
  }

}
