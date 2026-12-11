import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('Keyword Organizer application', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('renders the app shell and activates the project list on the default route', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    expect(router.url).toBe('/list');
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Welcome to');
    expect(fixture.nativeElement.querySelector('app-list')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Add New');
  });
});
