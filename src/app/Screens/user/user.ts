import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user',
imports: [CommonModule, FormsModule, RouterModule,HttpClientModule],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {

  /**
   *
   */
  constructor(private http: HttpClient) {
    
    
  }

  User= {
  id: 0,
  name: "",
  email: "",
  phone: ""
}
editMode = false;




  saveUser()
  {
  this.http.post('http://localhost:5240/api/Home/createUser', this.User)
      .subscribe({
        next: (res) => {
          console.log('User created:', res);
          this.getUsers(); this.resetForm();
        },
        error: (err) => {
          console.error('Error creating user:', err);
        }
      });
  }

  resetForm(): void {
    this.User = {
      id: 0,
      name: '',
      email: '',
      phone: ''
    };
    this.editMode = false;
  }

  editUser(data:any)
  {
//  this.http.get<any[]>('http://localhost:5240/api/Home/GetUserbyid?id='+id)
    
//       .subscribe({
//         next: (data) => {
//           console.log("myuser: ",data)
//           this.User.id=data[id];
//           console.log("myuser: ",this.User.id)
//         },
//         error: (error) => {
//           console.error('Error fetching users 5:', error);
//         }
//       });


this.User=data;
console.log("myuser: ",this.User)
this.editMode = true;
  }



 

  deleteUser(id: any): void {
    console.log(id);
  if (confirm('Are you sure you want to delete this user?')) {
    this.http.delete(`http://localhost:5240/api/Home/deleteUser?id=`+id)
      .subscribe({
        next: (res) => {
          console.log('User deleted:', res);
          this.getUsers(); // Refresh user list
        },
        error: (err) => {
          console.error('Error deleting user:', err);
        }
      });
  }
}

  

  ngOnInit(): void {
    this.getUsers();
    
  }


  users: any[] = [];

 

  getUsers(): void {
    this.http.get<any[]>('http://localhost:5240/api/Home/getUser')
    
      .subscribe({
        next: (data) => {
          this.users = data;
          console.log("myuser: ",data)
        },
        error: (error) => {
          console.error('Error fetching users 5:', error);
        }
      });
  }
}
