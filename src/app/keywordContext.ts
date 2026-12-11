import { KeyedCollection } from './KeyedCollection';
import { Project } from './project';

export class KeywordContext {
  static appStorageKey = 'keywords';
  appStorageDate: Number;
  projectList: KeyedCollection<Project>;

  constructor() {
    this.projectList = new KeyedCollection<Project>();
  }

}
