import { Component, OnInit } from '@angular/core';
import { Residence } from '../../models/residence';
import { ResidenceService } from '../../services/residence.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent implements OnInit{
  constructor(private rs:ResidenceService,private r:Router){}
  ngOnInit(): void {
    this.rs.getAll().subscribe((data:any)=>{
      this.residenceList=data
      console.log(this.residenceList)
    })
  }

  residenceList:Residence[]=[]
  deleteRes(id:any){
    this.rs.deleteRes(id).subscribe(()=>{
      this.ngOnInit();
      console.log("deleted")
    })
  }
}
