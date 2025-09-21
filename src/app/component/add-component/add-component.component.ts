import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NetworkServiceService } from 'src/app/services/network-service.service';

@Component({
  selector: 'app-add-component',
  templateUrl: './add-component.component.html',
  styleUrls: ['./add-component.component.css']
})
export class AddComponentComponent {
  formG!:FormGroup;
  submitted:boolean=false;
  edit!:boolean;
  id!:any;
constructor(private fb:FormBuilder,private ss:NetworkServiceService,private ar:ActivatedRoute, private route:Router)
{
  this.formG=this.fb.group({
    name:["",[Validators.required,Validators.minLength(3),Validators.maxLength(100)]],
    dob:["",[Validators.required,this.dateValid]],
    startDate:["",[Validators.required,this.dateValid]],
    endDate:["",[Validators.required,this.dateValid]],
    email:["",[Validators.required,Validators.pattern(/^[a-zA-Z0-9+%-.]+@[A-Za-z0-9]+\.[a-zA-Z]{2,3}$/),this.uniqueValidator]],
    phoneNumber:["",[Validators.required,Validators.pattern(/^[6-9]{1}[0-9]{9}$/)]]
  },{validators:this.dataRange});
  console.log(this.formG.valid);
  this.id=this.ar.snapshot.paramMap.get('id')|| '';
  this.edit=this.id;
  if(this.edit)
  {
    this.ss.getById(this.id).subscribe((data)=>
    {
      this.formG.patchValue(data);
    });

  }

}

dateValid(cont:AbstractControl):ValidationErrors|null{
  const val=cont.value;
  const pat=/^\d{4}-\d{2}-\d{2}$/;
  if(!pat.test(val))
  {
    return { retVal:true}
  }
  return null;

}
    dataRange(cont:FormGroup): ValidationErrors|null
    {
      const start=new Date(cont.get('startDate')?.value);
      const end=new Date(cont.get('endDate')?.value);

      if(start && end && end < start)
      {
        return {invalid:true}
      }
      return null;
    }
    uniqueValidator(cont:AbstractControl): ValidationErrors|null
    {
        const val=cont.value;
       //console.log(val);
        let jsonString=JSON.parse(localStorage.getItem('personArray')||'[]');
       // console.log(jsonString);
        if(Array.isArray(jsonString))
        {
            const personEmails=jsonString.map((em:any)=>em.email);
            if(personEmails.includes(val))
            {
              return { unique:true}
            }
        }
        return null;
       
    }
    addInfo()
    {
      console.log(this.formG.valid);
    //  console.log(this.formG.errors);
      //console.log(this.formG.value);
      if(this.formG.valid)
      {
        if(this.edit)
        {
            this.ss.updatePerson(this.id,this.formG.value).subscribe(()=>
            {
                alert("update successfull");
                this.route.navigate(['/viewAll']);
                
            });
        }
        else{
         // this.submitted=true;
        this.ss.addPerson(this.formG.value).subscribe((data)=>
        {
         
            alert("data added successfuly");
            this.formG.reset();
            this.submitted=false;
        })
      }
      }

    }

  
}

