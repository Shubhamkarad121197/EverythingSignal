import { Routes } from '@angular/router';
import { SignalEverythingComponent } from '../components/signal-everything/signal-everything.component';

export const routes: Routes = [
    {path:'',pathMatch:"full",  redirectTo:'basicSignal'},
    {path:'basicSignal', loadComponent:()=>import('../components/signal-everything/signal-everything.component').then((c)=>c.SignalEverythingComponent)},
    {path:'computedSignal',loadComponent:()=>import('../components/computed-signal/computed-signal.component').then((c)=>c.ComputedSignalComponent)},

    {path:'effects',loadComponent:()=>import('../components/effects/effects.component').then((c)=>c.EffectsComponent) }
        
    
];
