import { Component, inject } from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [RouterOutlet]
})
export class AppComponent {
  translate = inject(TranslateService);

  title = 'circe-angular';

  constructor() {
    this.translate.addLangs(['en', 'fr']);
    this.translate.setFallbackLang('fr');
  }

}
