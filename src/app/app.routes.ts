import { Routes } from '@angular/router';
import { NoteTaking } from './note-taking/note-taking';
import { AddNote } from './add-note/add-note';
// import { UpdateNote } from './update-note/update-note';

export const routes: Routes = [
  {
    path: '',
    component: NoteTaking,
  },
  {
    path: 'AddNote',
    component: AddNote,
  },
  // {
  //   path: 'updateNote',
  //   component: UpdateNote,
  // },
];
