# ACM Compiler Project

## Overview
The ACM Compiler Project is a TypeScript-based compiler designed to process source code, tokenize it, parse it into an abstract syntax tree (AST), and generate target code. This project serves as an educational tool for understanding the fundamental concepts of compiler design.

## Project Structure
```
acm-compiler-project
├── src
│   ├── main.ts          # Entry point of the compiler application
│   ├── lexer
│   │   └── lexer.ts     # Lexer for tokenizing source code
│   ├── parser
│   │   └── parser.ts    # Parser for constructing the AST
│   ├── codegen
│   │   └── codegen.ts   # Code generator for producing target code
│   └── types
│       └── index.ts     # Type definitions used throughout the compiler
├── package.json         # npm configuration file
├── tsconfig.json        # TypeScript configuration file
└── README.md            # Project documentation
```

## Features
- **Lexer**: Tokenizes input source code into a list of tokens.
- **Parser**: Parses the list of tokens and constructs an abstract syntax tree (AST).
- **Code Generator**: Generates target code from the AST.

## Installation
To install the necessary dependencies, run the following command:
```
npm install
```

## Usage
To compile a source file, run the following command:
```
npm run build
```

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.