import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { ButtonLinearComponent } from "../../components/button-linear/button-linear.component";
import { HomeService } from '../../services/home.service';
import { IProduct } from '../../models/product';
import { LoadingComponent } from "../../components/loading/loading.component";
import { CardSkeleton } from "../../components/card-skeleton/card-skeleton";

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, CommonModule, ButtonLinearComponent, LoadingComponent, FormsModule, CardSkeleton],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {
  public onDestroy$: Subject<void> = new Subject<void>();
  public isButtonLoading = false;
  public isLoadingProducts = false;
  public trashLoadingMap: { [id: string]: boolean } = {};
  public saveLoadingMap: { [id: string]: boolean } = {};
  public products: IProduct[] = [];
  public mainFormGroup: FormGroup;
  public editingProductId: string | null = null;
  public editingProduct: IProduct = {} as IProduct;



  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly homeService: HomeService
  ) {
    this.mainFormGroup = this.formBuilder.group({
      name: ['', Validators.required],
      sku: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
    });
  }


  ngOnInit() {
    this.loadProducts();
  }

  ngOnDestroy() {
    this.onDestroy$.next();
    this.onDestroy$.complete();
  }

  loadProducts() {
    this.isLoadingProducts = true;
    this.homeService.getProductsList()
      .pipe(takeUntil(this.onDestroy$))
      .subscribe({
        next: (products: IProduct[]) => {
          this.products = products;
          this.isLoadingProducts = false;
        },
        error: (err: HttpErrorResponse) => {
          this.isLoadingProducts = false;
          console.error('Erro ao carregar produtos:', err);
        },
      });
  }

  onSubmit(): void {
    if (!this.mainFormGroup.valid) {
      this.mainFormGroup.markAllAsTouched();
      return;
    }
    this.isButtonLoading = true;
    const productData: IProduct = this.mainFormGroup.value;

    this.homeService.createProduct(productData)
      .pipe(takeUntil(this.onDestroy$))
      .subscribe({
        next: (newProduct: IProduct) => {
          this.isButtonLoading = false;
          this.mainFormGroup.reset();
          this.loadProducts();
        },
        error: (err: HttpErrorResponse) => {
          this.isButtonLoading = false;
          console.error('Erro ao criar produto:', err);
        },
      });
  }

  deleteProduct(productId: string): void {
    this.trashLoadingMap[productId] = true;

    this.homeService.deleteProduct(productId)
      .pipe(takeUntil(this.onDestroy$))
      .subscribe({
        next: () => {
          this.products = this.products.filter(p => p.id !== productId);
          delete this.trashLoadingMap[productId];
        },
        error: (err: HttpErrorResponse) => {
          delete this.trashLoadingMap[productId];
          console.error('Erro ao deletar produto:', err);
        },
      });
  }

  copyToClipboard(value: string) {
    navigator.clipboard.writeText(value).then(() => {
      alert('ID copiado para a área de transferência!');
    });
  }

  getShortId(id: string) {
    return id.slice(0, 8) + '...';
  }

  startEdit(product: IProduct) {
    this.editingProductId = product.id;
    this.editingProduct = { ...product };
  }

  cancelEdit() {
    this.editingProductId = null;
  }

  saveEdit(productId: string) {
    this.saveLoadingMap[productId] = true;

    this.homeService.updateProduct(productId, this.editingProduct)
      .pipe(takeUntil(this.onDestroy$))
      .subscribe({
        next: () => {
          this.loadProducts();
          delete this.saveLoadingMap[productId];
          this.editingProductId = null;
        },
        error: (err) => {
          delete this.saveLoadingMap[productId];
          console.error('Erro ao atualizar produto', err);
        }
      });
  }

}
