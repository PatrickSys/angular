export interface FrameworkAdapter {
  // Returns the name of the framework (e.g., 'angular', 'react')
  getName(): string;

  // Given a file path, extracts framework-specific metadata
  extractMetadata(filePath: string): FrameworkMetadata[];
}

export interface FrameworkMetadata {
  // The name of the code construct (e.g., 'AppComponent', 'UserService')
  name: string;
  // The type of the construct (e.g., 'Component', 'Service', 'Hook')
  type: string;
  // The file path where the construct is defined
  filePath: string;
  // The line number where the construct starts
  startLine: number;
  // The line number where the construct ends
  endLine: number;
}

export interface EnrichedSearchResult {
  // The file path of the search result
  relativePath: string;
  // The line number where the result starts
  startLine: number;
  // The line number where the result ends
  endLine: number;
  // The score of the search result
  score: number;
  // The content of the search result
  content: string;
  // The framework-specific metadata associated with the search result
  frameworkMetadata?: FrameworkMetadata;
}
