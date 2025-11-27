import { Routes } from '@angular/router';
import { Listfilm } from './listfilm/listfilm';
import { AjoutFilm } from './ajout-film/ajout-film';
import { EditFilm } from './edit-film/edit-film';
import { LoginComponent } from './login/login';


export const routes: Routes = [
    { path: 'lfilms', component: Listfilm },
    { path: 'add-Films', component: AjoutFilm },
    { path: 'login', component: LoginComponent },
    { path: 'edit-film/:id', component: EditFilm },
    
];
