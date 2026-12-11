import { TestBed } from '@angular/core/testing';
import { KeywordContext } from './keywordContext';
import { KeywordService } from './keyword.service';
import { LocalStorageService } from './localStorageService';
import { Project } from './project';

describe('KeywordService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [KeywordService, LocalStorageService] });
    localStorage.removeItem(KeywordContext.appStorageKey);
  });

  afterEach(() => localStorage.removeItem(KeywordContext.appStorageKey));

  it('saves projects under the existing storage key and reads them back', () => {
    const service = TestBed.inject(KeywordService);
    const project = new Project();
    project.name = 'Sample';
    service.saveProject(project);
    expect(localStorage.getItem('keywords')).not.toBeNull();
    const reloaded = new KeywordService(TestBed.inject(LocalStorageService));
    expect(reloaded.getProject('sample').name).toBe('Sample');
  });
});
