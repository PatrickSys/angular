# Modular Code Search

This project provides a modular and extensible framework for indexing and searching codebases. It is designed to be used by AI agents to provide them with context about a project, and it can be adapted to support any programming language or framework.

## Architecture

The project is built around a core search engine and a set of framework adapters. The core search engine is responsible for the generic tasks of indexing and searching, while the framework adapters are responsible for extracting framework-specific metadata.

This modular architecture makes it easy to add support for new frameworks. To add support for a new framework, you simply need to create a new class that implements the `FrameworkAdapter` interface.

## Getting Started

### Prerequisites

-   Node.js
-   An OpenAI API key
-   A Zilliz Cloud account

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/modular-code-search.git
    ```
2.  Install the dependencies:
    ```bash
    cd modular-code-search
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

-   `index_codebase(projectPath: string)`: Indexes the codebase at the given path.
-   `search_code(projectPath: string, query: string, limit: number)`: Performs a semantic search on the codebase.
