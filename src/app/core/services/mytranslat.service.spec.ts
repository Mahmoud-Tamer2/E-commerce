import { TestBed } from '@angular/core/testing';

import { MytranslatService } from './mytranslat.service';

describe('MytranslatService', () => {
  let service: MytranslatService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MytranslatService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
