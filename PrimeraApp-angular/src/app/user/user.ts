import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

// type User = {
//   id: string;
//   avatar: string;
//   name: string;
// };

interface Users {
  id: string;
  avatar: string;
  name: string;
}

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({ required: true }) user!: Users;
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  @Output() select = new EventEmitter();
  // select = output<string>();

  get imagePath() {
    return '../../assets/users/' + this.user.avatar;
  }

  onSelectUser() {
    this.select.emit(this.user.id);
  }
}

// selectedUser = signal(DUMMY_USERS[randomIndex]);
//   imagePath = computed(() => '../../assets/users/' + this.selectedUser().avatar);

// get imagePath() {
//   return '../../assets/users/' + this.selectedUser.avatar;
// }
// const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
// this.selectedUser.set(DUMMY_USERS[randomIndex]);
// this.selectedUser = DUMMY_USERS[randomIndex];
