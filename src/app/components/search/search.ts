import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-search',
  imports: [RouterLink],
  templateUrl: './search.html',
  styleUrl: './search.scss'
})
export class Search {
  x: any;

  searchItem: any;

  constructor(private route:ActivatedRoute){};

  ngOnInit() {
    this.route.params.subscribe((p) => {
      this.x = p['id'];
      // this.x = this.route.snapshot.params['id'];

      console.log(this.x);
    })

    this.route.queryParams.subscribe((p) => {
      this.searchItem = p;
      console.log(p);
    })
  }
}
