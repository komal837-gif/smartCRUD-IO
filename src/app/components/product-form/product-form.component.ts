
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/models/product';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit, OnChanges {
isInEditMode:boolean = false;
@ViewChild ('productForm') productForm!:NgForm;
@Output() emitNewProduct:EventEmitter<Iproduct> = new EventEmitter<Iproduct>()
@Output() emitUpdatedObj:EventEmitter<Iproduct> = new EventEmitter<Iproduct>()
@Input() editProd!:Iproduct;
  constructor(private _uuid:UuidService) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['editProd'] ['currentValue']){
      this.isInEditMode=true;
      this.productForm.form.patchValue(changes['editProd'] ['currentValue'])
    }
  }

  onProductAdd(){
    if(this.productForm.valid){
      let productObj:Iproduct = {
      ...this.productForm.value,
      id:this._uuid.uuid()
    }

    this.productForm.reset()
    this.emitNewProduct.emit(productObj)
  
    }
  }

  onUpdate(){
   if(this.productForm.valid){
     let updatedObj:Iproduct={
      ...this.productForm.value,
      id:this.editProd.id
    }

    this.isInEditMode=false
    this.productForm.reset()
    this.emitUpdatedObj.emit(updatedObj)
  }

   }
}
