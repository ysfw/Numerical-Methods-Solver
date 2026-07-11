import { Routes } from '@angular/router';
import { LinearSolverComponent } from './components/linear-solver/linear-solver';
import { RootFinderComponent } from './components/root-finder/root-finder';
import { HomeComponent } from './components/home/home';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'linear-solver', component: LinearSolverComponent },
    { path: 'root-finder', component: RootFinderComponent }
];
