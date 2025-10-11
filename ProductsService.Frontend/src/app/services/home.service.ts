import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IProduct } from "../models/product";

@Injectable({
    providedIn: 'root',
})
export class HomeService {
    private readonly baseEndpoint = 'https://products--productsbackend--6vxcjn5m2584.code.run/products';
    constructor(public httpClient: HttpClient) { }

    private getRequestHeaders() {
        return {
            headers: new HttpHeaders({
                'Content-Type': 'application/json',
            })
        };
    }

    createProduct(product: IProduct): Observable<IProduct> {
        return this.httpClient.post<IProduct>(
            this.baseEndpoint,
            product,
            this.getRequestHeaders()
        );
    }

    getProductsList(): Observable<IProduct[]> {
        return this.httpClient.get<IProduct[]>(
            this.baseEndpoint,
            this.getRequestHeaders()
        );
    }

    getProduct(productId: string): Observable<IProduct> {
        return this.httpClient.get<IProduct>(
            `${this.baseEndpoint}?productId=${productId}`,
            this.getRequestHeaders()
        );
    }

    updateProduct(productId: string, updatedProduct: IProduct): Observable<IProduct> {
        return this.httpClient.put<IProduct>(
            `${this.baseEndpoint}/${productId}`, 
            updatedProduct,
            this.getRequestHeaders()
        );
    }

    deleteProduct(productId: string): Observable<IProduct> {
        return this.httpClient.delete<IProduct>(
            `${this.baseEndpoint}?productId=${productId}`,
            this.getRequestHeaders()
        );
    }
}