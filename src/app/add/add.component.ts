import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ResidenceService } from '../../services/residence.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrl: './add.component.css'
})
export class AddComponent {

  constructor(private ss:ResidenceService,private r:Router){}
  resform!:FormGroup
  ngOnInit(): void {
    this.resform=new FormGroup({
      name:new FormControl(''),
      address:new FormControl(''),
      image:new FormControl(''),
      created_at:new FormControl(new Date),
      updated_at:new FormControl(new Date),
      status:new FormControl('')
    })
  }
  add(){
    console.log(this.resform.value)
    this.ss.addRes(this.resform.value).subscribe(()=>
    {
      console.log(this.resform.value)
      this.r.navigate(['/listRes'])
      console.log("added successfully")
    });
  }
}
