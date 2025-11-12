import { Context, MilvusVectorDatabase, OpenAIEmbedding } from '@zilliz/claude-context-core';
import * as fs from 'fs';
import * as path from 'path';
import {Project, ts} from 'ts-morph';

// Initialize the Context
const embedding = new OpenAIEmbedding({
  apiKey: process.env.OPENAI_API_KEY || 'your-openai-api-key',
  model: 'text-embedding-3-small',
});
const vectorDatabase = new MilvusVectorDatabase({
  address: process.env.MILVUS_ADDRESS || 'your-zilliz-cloud-public-endpoint',
  token: process.env.MILVUS_TOKEN || 'your-zilliz-cloud-api-key',
});
const context = new Context({
  embedding,
  vectorDatabase,
});

// Function to find the root of the Angular project
function findAngularProjectRoot(startPath: string): string | null {
  let currentPath = startPath;
  while (currentPath !== path.parse(currentPath).root) {
    if (fs.existsSync(path.join(currentPath, 'angular.json'))) {
      return currentPath;
    }
    currentPath = path.dirname(currentPath);
  }
  return null;
}

// Function to extract Angular-specific information
function extractAngularInfo(filePath: string): any[] {
  const project = new Project();
  const sourceFile = project.addSourceFileAtPath(filePath);
  const angularInfo = [];

  // Find all classes in the file
  sourceFile.getClasses().forEach(classDeclaration => {
    const className = classDeclaration.getName();
    let classType = 'Class'; // Default to 'Class'

    // Check for decorators
    classDeclaration.getDecorators().forEach(decorator => {
      const decoratorName = decorator.getName();
      if (decoratorName === 'Component') {
        classType = 'Component';
      } else if (decoratorName === 'Directive') {
        classType = 'Directive';
      } else if (decoratorName === 'Injectable') {
        classType = 'Injectable';
      } else if (decoratorName === 'NgModule') {
        classType = 'NgModule';
      } else if (decoratorName === 'Pipe') {
        classType = 'Pipe';
      }
    });

    angularInfo.push({
      name: className,
      type: classType,
      filePath: filePath,
    });
  });

  return angularInfo;
}

// Function to index the codebase
export async function indexCodebase(projectPath: string) {
  const angularProjectRoot = findAngularProjectRoot(projectPath);
  if (!angularProjectRoot) {
    console.error('Angular project root not found.');
    return;
  }

  // Index the entire codebase using the Context
  await context.indexCodebase(angularProjectRoot);

  // Extract and store Angular-specific information
  const project = new Project();
  project.addSourceFilesFromTsConfig(path.join(angularProjectRoot, 'tsconfig.json'));
  const sourceFiles = project.getSourceFiles();
  const allAngularInfo = [];
  sourceFiles.forEach(sourceFile => {
    const filePath = sourceFile.getFilePath();
    if (filePath.endsWith('.ts')) {
      const angularInfo = extractAngularInfo(filePath);
      allAngularInfo.push(...angularInfo);
    }
  });

  // Store the extracted information in a JSON file
  const angularInfoPath = path.join(angularProjectRoot, 'angular-info.json');
  fs.writeFileSync(angularInfoPath, JSON.stringify(allAngularInfo, null, 2));
  console.log(`Angular-specific information saved to ${angularInfoPath}`);
}

// Function to perform a semantic search
export async function semanticSearch(projectPath: string, query: string, limit: number) {
  const angularProjectRoot = findAngularProjectRoot(projectPath);
  if (!angularProjectRoot) {
    console.error('Angular project root not found.');
    return;
  }

  // Perform the semantic search
  const searchResults = await context.semanticSearch(angularProjectRoot, query, limit);

  // Load the Angular-specific information
  const angularInfoPath = path.join(angularProjectRoot, 'angular-info.json');
  if (!fs.existsSync(angularInfoPath)) {
    return searchResults;
  }
  const angularInfo = JSON.parse(fs.readFileSync(angularInfoPath, 'utf-8'));

  // Enrich the search results
  const enrichedResults = searchResults.map(result => {
    const matchingInfo = angularInfo.find(info => info.filePath === result.relativePath);
    if (matchingInfo) {
      return {
        ...result,
        angularInfo: matchingInfo,
      };
    }
    return result;
  });

  return enrichedResults;
}
