// import { Component } from '@angular/core';
// import { Note } from '../add-note/add-note';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// @Component({
//   selector: 'app-update-note',
//   imports: [CommonModule],
//   templateUrl: './update-note.html',
//   styleUrl: './update-note.css',
// })
// export class UpdateNote {
//   notes: Note[] = [];
//   title: string | undefined;
//   content: string | undefined;
//   updateId: number = 0;
//   startUpdating(Id: number) {
//     const existedNoteId = this.notes.find((n) => n.Id == Id);
//     if (existedNoteId) {
//       this.updateId=
//     }
//   }

//   update() {
//     const note = this.notes.find((p) => p.Id === this.updateId);
//     note.newTitle = this.title;
//     note.newContent = this.content;
//     this.title = '';
//     this.content = '';
//     note.UpdatedAt = new Date();
//     this.updateId = null;
//   }
// }
