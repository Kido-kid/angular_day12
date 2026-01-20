import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'AngularHTTPClient';
  remoteApi = 'https://jsonplaceholder.typicode.com/users';
  users: any[]= [];

  newUser={ name: '', email:''};
  updateUser = { id:'',name:'',email:''};
  patchUser = { id:'',name:''};
  deleteId = '';

  private http = inject(HttpClient);

  getUsers(){
    this.http.get<any[]>(this.remoteApi).subscribe(data=>{
      this.users = data;
    });
  }

  addUser() { 
    this.http.post(this.remoteApi, this.newUser).subscribe(res => { 
      console.log('POST response:', res); 
      this.getUsers(); 
      this.newUser = { name: '', email: '' }; 
    });
 }

  updateUserPut() { 
    const url = `${this.remoteApi}/${this.updateUser.id}`; 
    this.http.put(url, { 
      name: this.updateUser.name, 
      email: this.updateUser.email 
  }).subscribe(res => { 
    console.log('PUT response:', res); 
    this.getUsers(); 
  }); 
}

  updateUserPatch() { 
    const url = `${this.remoteApi}/${this.patchUser.id}`; 
    this.http.patch(url, { name: this.patchUser.name }) .subscribe(res => { 
      console.log('PATCH response:', res); 
      this.getUsers(); 
    }); 
  }

  deleteUser() { 
    const url = `${this.remoteApi}/${this.deleteId}`; 
    this.http.delete(url).subscribe(res => { 
      console.log('DELETE response:', res); 
      this.getUsers(); 
    }); 
  }
}
