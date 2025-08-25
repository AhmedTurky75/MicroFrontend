import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'testone',
        loadComponent: () =>
            import('../testsmodule/testsmodule.module').then(m => m.TestsmoduleModule)
    },
    {
        path: 'testtwo',
        loadComponent: () =>
            import('./testsmodule/testsmodule.module').then(m => m.TestsmoduleModule)
    }
];
