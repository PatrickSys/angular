import { createMcpServer } from '@zilliz/claude-context-mcp';
import { indexCodebase, semanticSearch } from './core';
import * as dotenv from 'dotenv';

dotenv.config();

const server = createMcpServer({
  tools: [
    {
      name: 'index_codebase',
      description: 'Index the Angular codebase.',
      run: async (projectPath: string) => {
        await indexCodebase(projectPath);
        return { success: true };
      },
    },
    {
      name: 'search_code',
      description: 'Perform a semantic search on the Angular codebase.',
      run: async (projectPath: string, query: string, limit: number) => {
        const results = await semanticSearch(projectPath, query, limit);
        return { results };
      },
    },
  ],
});

server.start();
