import { Routes } from '@angular/router';
import { Server } from "./server/server";
import { Child } from "./child/child";
import { ExSwitch } from "./ex-switch/ex-switch";
import { EgStyle } from "./eg-style/eg-style";
import {LoginForm} from './login/login'
import { P1Component } from './components/p1-component/p1-component';
import { P2Component } from './components/p2-component/p2-component';
import { Search } from './components/search/search';

import { authGuard } from './guards/auth-guard';
import { asynGuardGuard } from './guards/asyn-guard-guard';
import { RxjsEg } from './components/rxjs-eg/rxjs-eg';
import { ServiceEg } from './components/service-eg/service-eg';

export const routes: Routes = [
    { path: '', component: Server, pathMatch:'full'},
    {path: 'login', component:LoginForm, canActivateChild:[authGuard]},
    {path: 'product', component: Child, children: [
        {path:'p1', component:P1Component},
        {path:'p2', component: P2Component}
    ]},
    {path: 'search', title:'Search ID', component: Search},
    {
        path: 'search/:id', 
        title:'Search', 
        component: Search, 
        canMatch: [asynGuardGuard],
    },
    {path:'rxjs', component: RxjsEg, data: {id: 'x'}},
    {path:'service', component: ServiceEg},
    {path: '**', component: EgStyle}
];
