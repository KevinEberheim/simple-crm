import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { DialogAddUser } from '../dialog-add-user/dialog-add-user';

@Component({
  selector: 'app-user',
  imports: [MatIconModule, MatButtonModule, MatTooltipModule],
  templateUrl: './user.html',
  styleUrl: './user.scss',
})
export class User {

  constructor(private dialog: MatDialog) {}

  openDialog() {
    this.dialog.open(DialogAddUser);
  }
}
