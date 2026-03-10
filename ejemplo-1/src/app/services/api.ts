import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  constructor(private http: HttpClient) {}


  getReporte(path:string , name:string) {
    //console.log(`http://localhost:8080/rep?path=${path}&name=${name}`)
    //return this.http.get(`http://localhost:8080/rep?path=${path}&name=${name}`);

    return this.http.get(
    'http://localhost:8080/rep',
    {
      params: { path: path, name: name },
      responseType: 'text'
    }
  );
  }

  createPartition(size:string , unit:string, path:string, type:string, name:string) {
    //console.log(`http://localhost:8080/rep?path=${path}&name=${name}`)
    //return this.http.get(`http://localhost:8080/rep?path=${path}&name=${name}`);

      return this.http.get(
      'http://localhost:8080/fdisk',
      {
        params: { size: size, unit: unit, path: path, type: type, name: name },
        responseType: 'text'
      }
    );
  }

  //http://localhost:8080/fdisk?size=2&unit=m&path=miDisco.dk&type=p&name=part1



}
