import { Component, inject ,signal} from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormBuilder, } from '@angular/forms';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  loginForm=new FormGroup({
    email:new FormControl('',[Validators.required,Validators.email]),
    password:new FormControl('',[Validators.required,Validators.minLength(6)])
  })

  loginform=this.fb.group({
    email:new FormControl('',[Validators.required,Validators.email]),
     password:new FormControl('',[Validators.required,Validators.minLength(6)])
  })
  onLogin(){
    console.log(this.loginForm.value);
  }
  checkFormStatus() {
  const email = this.loginForm.controls.email;

  console.log('Touched:', email.touched);
  console.log('Untouched:', email.untouched);
  console.log('Dirty:', email.dirty);
  console.log('Pristine:', email.pristine);
  console.log('Valid:', email.valid);
  console.log('Invalid:', email.invalid);
  console.log('Errors:', email.errors);
}
 get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }
}
