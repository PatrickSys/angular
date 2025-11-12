This document provides instructions for AI agents on how to use the Modular Code Search MCP.

## Available Tools

### `index_codebase`

Indexes the codebase at the given path. This will also extract framework-specific metadata (e.g., Angular components, services).

-   **Parameters**:
    -   `projectPath` (string): The path to the root of the project.
-   **Returns**:
    -   `{ success: boolean }`: An object indicating whether the indexing was successful.

### `search_code`

Performs a semantic search on the codebase. The search results will be enriched with framework-specific metadata.

-   **Parameters**:
    -   `projectPath` (string): The path to the root of the project.
    -   `query` (string): The search query.
    -   `limit` (number): The maximum number of results to return.
-   **Returns**:
    -   `{ results: EnrichedSearchResult[] }`: An object containing an array of enriched search results.

## Example Usage with an Angular Project

1.  **Index the codebase**:
    ```
    await index_codebase('/path/to/your/angular/project');
    ```
2.  **Search the codebase**:
    ```
    const results = await search_code('/path/to/your/angular/project', 'How do I create a new component?', 5);
    ```
3.  **Inspect the results**:
    The `results` array will contain objects with the following shape:
    ```
    {
      "relativePath": "src/app/app.component.ts",
      "startLine": 10,
      "endLine": 20,
      "score": 0.85,
      "content": "...",
      "frameworkMetadata": {
        "name": "AppComponent",
        "type": "Component",
        "filePath": "src/app/app.component.ts"
      }
    }
    ```
    You can use the `frameworkMetadata` to understand the context of the search result. For example, you can see that the result is from a component named `AppComponent`.
