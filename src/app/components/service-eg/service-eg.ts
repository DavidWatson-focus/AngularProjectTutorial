import { Component } from '@angular/core';
import { App as AppService } from '../../services/app';

@Component({
  selector: 'app-service-eg',
  imports: [],
  templateUrl: './service-eg.html',
  styleUrl: './service-eg.scss'
})
export class ServiceEg {
  title = 'myApp';

  data: any;

  constructor(private service: AppService){}

  ngOnInit() {
    this.data = this.service.getData();
  }
}
