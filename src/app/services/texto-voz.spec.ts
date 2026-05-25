import { TestBed } from '@angular/core/testing';

import { TextoVoz } from './texto-voz';

describe('TextoVoz', () => {
  let service: TextoVoz;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TextoVoz);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
