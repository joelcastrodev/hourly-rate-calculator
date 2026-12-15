# Architecture

## How it works

```mermaid
graph LR
    A[JSON Input] --> B[Calculator]
    B --> C[JSON Output]
```

## Data Flow

```mermaid
flowchart TD
    A[Read JSON file] --> B[Calculate gross target]
    B --> C[Add expenses]
    C --> D[Divide by hours]
    D --> E[Apply profit margin]
    E --> F[Output result]
```