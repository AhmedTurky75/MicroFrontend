import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'testone',

        loadComponent: () => {
            return loadRemoteModule({
                remoteName: 'mfeApp',
                exposedModule: './testoneComponent'
            }).then(m => m.TestoneComponent).catch(err => { console.error('Error loading remote component', err); });
        }
    },
    {
        path: 'testtwo',
        loadChildren: () => {
            return loadRemoteModule({
                remoteName: 'mfeApp',
                exposedModule: './testtwoComponent'
            }).then(m => m.TesttwoComponent).catch(err => { console.error('Error loading remote component', err); });
        }
    }
];
