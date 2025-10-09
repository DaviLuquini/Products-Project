import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root',
})
export class HomeService {
    constructor(
        public httpClient: HttpClient,
    ) {

    }

    /**
    *
    * @returns Observable<PagedCourse[]>
    */
    getCoursesList(filter: PagedFilter): Observable<PagedModel<ICourse>> {
        const params = new HttpParams({ fromObject: filter as any });
        const paramsNotNull = this.removeNullValuesFromQueryParams(params);

        return this.httpClient.get<PagedModel<ICourse>>(
            `${this.baseEndpoint}/search`,
            {
                params: paramsNotNull,
                ...this.getRequestHeaders()
            }
        );
    }
}