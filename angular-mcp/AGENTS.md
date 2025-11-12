This document provides instructions for AI agents on how to use the Angular MCP.

## Available Tools

### `index_codebase`

Indexes the Angular codebase at the given path.

-   **Parameters**:
    -   `projectPath` (string): The path to the root of the Angular project.
-   **Returns**:
    -   `{ success: boolean }`: An object indicating whether the indexing was successful.

### `search_code`

Performs a semantic search on the Angular codebase.

-   **Parameters**:
    -   `projectPath` (string): The path to the root of the Angular project.
    -   `query` (string): The search query.
    -   `limit` (number): The maximum number of results to return.
-   **Returns**:
    -   `{ results: any[] }`: An object containing an array of search results.

## Example Usage

1.  **Index the codebase**:
    ```
    await index_codebase('/path/to/your/angular/project');
    ```
2.  **Search the codebase**:
    ```
    const results = await search_code('/path/to/your/angular/project', 'How do I create a new component?', 5);
    ```
