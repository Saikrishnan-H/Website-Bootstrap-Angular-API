import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-singleview',
  imports: [],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleview {
  singleproduct:any;
  constructor(private route:ActivatedRoute,private apiservice:Apiservice){}
  ngOnInit(){
    const
    productid=this.route.snapshot.paramMap.get('titleid');
    if(productid){
      this.apiservice.getSingleProduct(productid).subscribe((data)=>{
        this.singleproduct=data
      });
    }
  }
}
