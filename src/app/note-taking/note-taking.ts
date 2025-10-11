import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { marked } from 'marked';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-note-taking',
  imports: [CommonModule, RouterOutlet, FormsModule],
  standalone: true,
  templateUrl: './note-taking.html',
  styleUrl: './note-taking.css',
})
export class NoteTaking {
  notes: any[] = [];
  title: string = '';
  content: string = '';
  nextId = 1;
  updateId: number | null = null;
  searchedNote: string | null = '';
  filterListNote: any[] = [];
  selectCategory: any[] = [];

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.filterListNote = [...this.notes];
  }
  addnote() {
    const note = {
      id: this.nextId,
      newTitle: this.title,
      newContent: this.content,
      markdownContent: this.convertToMarkdown(this.content),
      CreatedAt: new Date(),
      UpdatedAt: new Date(),
      imp: false,
      selectedCat: [...this.selectCategory],
    };
    this.notes.push(note);
    console.log(this.notes);
    this.title = '';
    this.content = '';
    // this.selectCategory = [];
    this.nextId++;
    this.searchNotes();
  }
  convertToMarkdown(text: string): SafeHtml {
    const rawHtml: string = marked(text);
    return this.sanitizer.bypassSecurityTrustHtml(rawHtml);
  }

  deleteByID(Id: number) {
    this.notes = this.notes.filter((p) => p.id != Id);
    console.log(this.notes);
    this.searchNotes();
  }

  startUpdating(Id: number) {
    const find1 = this.notes.find((p) => p.id == Id);
    if (find1) {
      this.title = find1.newTitle;
      this.content = find1.newContent;

      this.updateId = find1.id;
    }
  }
  update() {
    const note = this.notes.find((p) => p.id === this.updateId);
    note.newTitle = this.title;
    note.newContent = this.content;
    this.title = '';
    this.content = '';
    note.UpdatedAt = new Date();
    this.updateId = null;
  }

  searchNotes() {
    if (!this.searchedNote) {
      this.filterListNote = this.notes;
    } else {
      this.filterListNote = this.notes.filter((note) =>
        note.newTitle.toLowerCase().includes(this.searchedNote!.toLowerCase())
      );
      this.searchedNote = null;
    }
  }
  sortByCreatedDateAt() {
    this.filterListNote.sort(
      (a, b) => new Date(b.CreatedAt).getTime() - new Date(a.CreatedAt).getTime()
    );
  }

  toggleBetween(Id: number) {
    const note = this.notes.find((n) => n.id === Id);
    if (note.imp === false) {
      note.imp = true;
    } else {
      note.imp = false;
    }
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

  sortbyCategory() {
    if (this.selectCategory.length > 0) {
      this.filterListNote = this.notes.filter((note) =>
        note.selectedCat.some((cat: any) => this.selectCategory.includes(cat))
      );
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
