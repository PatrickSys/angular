# Angular MCP

This project provides a Model-Context-Protocol (MCP) server for indexing and searching Angular codebases. It's designed to be used by AI agents to provide them with context about an Angular project.

## Features

-   **Codebase Indexing**: Indexes an Angular codebase using a vector database.
-   **Semantic Search**: Provides a semantic search API to find relevant code snippets.
-   **Angular-Specific Information**: Extracts information about Angular-specific constructs like modules, components, and services.

## Getting Started

### Prerequisites

-   Node.js
-   An OpenAI API key
-   A Zilliz Cloud account

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/angular-mcp.git
    ```
2.  Install the dependencies:
    ```bash
    cd angular-mcp
    npm install
    ```
3.  Set up your environment variables in a `.env` file:
    ```
    OPENAI_API_KEY=your-openai-api-key
    MILVUS_ADDRESS=your-zilliz-cloud-public-endpoint
    MILVUS_TOKEN=your-zilliz-cloud-api-key
    ```
4.  Compile the TypeScript code:
    ```bash
    npx tsc
    ```
5.  Run the MCP server:
    ```bash
    node dist/mcp.js
    ```

## Usage

The MCP server exposes the following tools:

-   `index_codebase(projectPath: string)`: Indexes the Angular codebase at the given path.
-   `search_code(projectPath: string, query: string, limit: number)`: Performs a semantic search on the Angular codebase.

## Contributing

Contributions are welcome! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) file for more information.
