import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { GeneralDialogData } from '../../../interfaces/general-dialog-data';

@Component({
  selector: 'app-general-dialog',
  imports: [MatButtonModule, MatDialogModule],
  templateUrl: './general-dialog.html',
})
export class GeneralDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: GeneralDialogData) {}
}
