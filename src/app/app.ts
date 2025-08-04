import { Component, signal, SimpleChange, ViewChild, ContentChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { Server } from "./server/server";
import { Child } from "./child/child";
import { ExSwitch } from "./ex-switch/ex-switch";
import { EgStyle } from "./eg-style/eg-style";
import { EgCustomPipe } from "./eg-custom-pipe/eg-custom-pipe";
import {LoginForm} from './login/login'
import { EgReactiveForm } from "./components/eg-reactive-form/eg-reactive-form";
import { ContentProjection } from './components/content-projection/content-projection';
import { ViewEncapsulation } from '@angular/core';
import { RxjsEg } from "./components/rxjs-eg/rxjs-eg";
import { FormsModule } from '@angular/forms';
import { ViewContentChild } from "./components/view-content-child/view-content-child";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RxjsEg, CommonModule, FormsModule, ContentProjection, ViewContentChild],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  encapsulation: ViewEncapsulation.ShadowDom
})

export class App {
  protected readonly title = signal('ngApp');
  
  message = "Hello child";

  // Output
  input = 0;
  showVal( count: number ) {
    console.log(count);
    this.input = count;
  }
  // id = 'x'

  msg = "";
  @ViewChild(ViewContentChild) messageViewChild: ViewContentChild |undefined;

  ngAfterViewInit() {
    console.log("----ngAfterViewInit------", this.messageViewChild );
  }

  @ContentChild(ViewContentChild) messageContentChild: ViewContentChild | undefined;

  ngAfterContentInit() { console.log("-----ngAfterContentInit------", this.messageContentChild); }

  ngOnInit() {
    this.msg = "Hello There.";
  }
  
}
