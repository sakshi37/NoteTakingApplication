import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  Notes: Note[] = [];
  nextId = 1;

  addNote(note: Note) {
    this.Notes.push({ ...note, id: this.nextId });
    this.nextId++;
  }

  update(
    id: number,
    updatedValues: Partial<Pick<Note, 'title' | 'content' | 'imp' | 'selectCat'>>
  ) {
    const existingNote = this.Notes.find((note) => note.id === id);

    if (!existingNote) return;
    this.Notes[id] = { ...this.Notes[id], ...updatedValues, updatedAt: new Date() };
  }

  delete(id: number) {
    console.log(this.Notes);
    console.log(id);
    this.Notes = this.Notes.filter((note) => note.id != id);
  }
}

export type Note = {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  imp: boolean;
  selectCat: any[];
};
