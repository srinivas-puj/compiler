import Lexer from "./lexer/lexer";
import { Parser } from "./parser/parser";
import { CodeGenerator } from "./codegen/codegen";

const sourceCode = `print hello world`;

function compile(source: string) {
    const lexer = new Lexer(source);
    const tokens = lexer.tokenize();

    const parser = new Parser(tokens);
    const ast = parser.parse();

    const codeGenerator = new CodeGenerator();
    const output = codeGenerator.generateCode(ast);

    return output;
}

const compiledCode = compile(sourceCode);
console.log("Compiled Output:", compiledCode);