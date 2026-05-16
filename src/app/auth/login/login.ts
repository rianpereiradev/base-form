import { AfterViewInit, Component, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment.development';

declare const google: any;

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements AfterViewInit {
  user: any = null;

  constructor(
    private zone: NgZone,
    private router: Router,
  ) {}

  ngAfterViewInit(): void {
    console.log('googleApi: ', environment!.googleApi);

    google.accounts.id.initialize({
      client_id: environment.googleApi,
      callback: (response: any) => this.handleLogin(response),
    });

    google.accounts.id.renderButton(document.getElementById('google-button'), {
      theme: 'outline',
      size: 'large',
    });
  }

  handleLogin(response: any) {
    const payload = this.decodeJwt(response.credential);

    this.zone.run(() => {
      this.user = payload;

      localStorage.setItem('user', JSON.stringify(payload));

      this.router.navigate(['/user'], {
        state: {
          user: payload,
        },
      });
    });

    console.log(payload);
  }

  decodeJwt(token: string) {
    return JSON.parse(atob(token.split('.')[1]));
  }
}
