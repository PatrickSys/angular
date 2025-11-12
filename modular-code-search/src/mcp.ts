import { createMcpServer } from '@zilliz/claude-context-mcp';
import { CoreSearchEngine } from './core';
import { AngularAdapter } from './angular.adapter';
import * as dotenv from 'dotenv';

dotenv.config();

const angularAdapter = new AngularAdapter();
const coreSearchEngine = new CoreSearchEngine(angularAdapter);

const server = createMcpServer({
  tools: [
    {
      name: 'index_codebase',
      description: 'Index the codebase using the configured framework adapter.',
      run: async (projectPath: string) => {
        await coreSearchEngine.indexCodebase(projectPath);
        return { success: true };
      },
    },
    {
      name: 'search_code',
      description: 'Perform a semantic search on the codebase.',
      run: async (projectPath:string, query: string, limit: number) => {
        const results = await coreSearchEngine.search(projectPath, query, limit);
        return { results };
      },
    },
  ],
});

server.start();
