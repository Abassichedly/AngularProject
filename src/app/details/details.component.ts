import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ResidenceService } from '../../services/residence.service';
import { Residence } from '../../models/residence';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit{
  id:any
  res:any
  constructor(private route :ActivatedRoute,private ss:ResidenceService){}
  ngOnInit(): void {
    this.route.paramMap.subscribe(param => {
      this.id = Number(param.get('id'));
      
      this.ss.getRes(this.id).subscribe( (data: Residence) => {
          this.res = data;
          console.log('ID from route:', this.id);
          console.log('Found residence from DB:', this.res);
        });
  });

  }
}
