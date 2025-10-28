import { Component, contentChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NoteTaking } from '../note-taking/note-taking';
import { Note, NotesService } from '../Services/notes-service';

@Component({
  selector: 'app-add-note',
  imports: [FormsModule],
  templateUrl: './add-note.html',
  styleUrl: './add-note.css',
})
export class AddNote {
  constructor(private router: Router, private noteService: NotesService) {}

  newNote = { id: 1, Title: '', content: '' };

  addNote() {
    console.log(this.newNote);

    this.noteService.addNote({
      id: 9999999,
      title: this.newNote.Title,
      content: this.newNote.content,
      createdAt: new Date(),
      updatedAt: new Date(),
      imp: false,
      selectCat: [],
    });

    this.newNote.Title = '';
    this.newNote.content = '';
    this.newNote.id++;
    console.log(this.newNote);
    this.router.navigate(['/']);
  }
}
