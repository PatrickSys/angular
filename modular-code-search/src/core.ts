import { Context, MilvusVectorDatabase, OpenAIEmbedding } from '@zilliz/claude-context-core';
import * as fs from 'fs';
import * as path from 'path';
import { FrameworkAdapter, EnrichedSearchResult } from './interfaces';

export class CoreSearchEngine {
  private context: Context;
  private frameworkAdapter: FrameworkAdapter;

  constructor(frameworkAdapter: FrameworkAdapter) {
    this.frameworkAdapter = frameworkAdapter;
    const embedding = new OpenAIEmbedding({
      apiKey: process.env.OPENAI_API_KEY || 'your-openai-api-key',
      model: 'text-embedding-3-small',
    });
    const vectorDatabase = new MilvusVectorDatabase({
      address: process.env.MILVUS_ADDRESS || 'your-zilliz-cloud-public-endpoint',
      token: process.env.MILVUS_TOKEN || 'your-zilliz-cloud-api-key',
    });
    this.context = new Context({
      embedding,
      vectorDatabase,
    });
  }

  public async indexCodebase(projectPath: string): Promise<void> {
    await this.context.indexCodebase(projectPath);

    const allMetadata = [];
    const files = this.getAllFiles(projectPath);
    for (const file of files) {
      const metadata = this.frameworkAdapter.extractMetadata(file);
      allMetadata.push(...metadata);
    }

    const metadataPath = path.join(projectPath, 'framework-metadata.json');
    fs.writeFileSync(metadataPath, JSON.stringify(allMetadata, null, 2));
    console.log(`${this.frameworkAdapter.getName()} metadata saved to ${metadataPath}`);
  }

  public async search(projectPath: string, query: string, limit: number): Promise<EnrichedSearchResult[]> {
    const searchResults = await this.context.semanticSearch(projectPath, query, limit);

    const metadataPath = path.join(projectPath, 'framework-metadata.json');
    if (!fs.existsSync(metadataPath)) {
      return searchResults;
    }
    const allMetadata = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));

    const enrichedResults = searchResults.map(result => {
      const matchingMetadata = allMetadata.find(meta => {
        return meta.filePath === result.relativePath &&
               result.startLine >= meta.startLine &&
               result.endLine <= meta.endLine;
      });
      return {
        ...result,
        frameworkMetadata: matchingMetadata,
      };
    });

    return enrichedResults;
  }

  private getAllFiles(dirPath: string, arrayOfFiles: string[] = []): string[] {
    const files = fs.readdirSync(dirPath);

    files.forEach(file => {
      if (fs.statSync(path.join(dirPath, file)).isDirectory()) {
        arrayOfFiles = this.getAllFiles(path.join(dirPath, file), arrayOfFiles);
      } else {
        arrayOfFiles.push(path.join(dirPath, file));
      }
    });

    return arrayOfFiles;
  }
}
