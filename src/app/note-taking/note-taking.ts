import { CommonModule } from '@angular/common';
import { Component, Injectable } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink } from '@angular/router';
// import { marked } from 'marked';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AddNote } from '../add-note/add-note';
import { Note, NotesService } from '../Services/notes-service';

@Component({
  selector: 'app-note-taking',
  imports: [CommonModule, RouterOutlet, FormsModule, RouterLink],
  standalone: true,
  templateUrl: './note-taking.html',
  styleUrl: './note-taking.css',
})
@Injectable({ providedIn: 'root' })
export class NoteTaking {
  title: string = '';
  content: string = '';
  nextId = 1;
  updateId: number | null = null;
  searchedNote: string | null = '';
  filterListNote: any[] = [];
  selectCategory: any[] = [];

  constructor(private sanitizer: DomSanitizer, private noteService: NotesService) {}

  get notes() {
    return this.noteService.Notes;
  }

  print() {
    console.log(this.noteService.Notes);
  }

  delete(Id: number) {
    this.noteService.delete(Id);
  }
  ngOnInit() {
    this.filterListNote = [...this.notes];
  }

  sortByCreatedDateAt() {
    this.filterListNote.sort(
      (a, b) => new Date(b.CreatedAt).getTime() - new Date(a.CreatedAt).getTime()
    );
  }

  flag = false;

  sortByImp() {
    this.flag = !this.flag;
    if (this.flag) {
      this.filterListNote = this.notes.filter((note) => note.imp);
    } else {
      this.filterListNote = this.notes;
    }
  }

  showAll() {
    return (this.filterListNote = this.notes);
  }

  toggleCategory(category: string, event: any) {
    if (event.target.checked) {
      this.selectCategory.push(category);
    } else {
      this.selectCategory = this.selectCategory.filter((s) => s != category);
    }
    // this.sortbyCategory();
  }
}
