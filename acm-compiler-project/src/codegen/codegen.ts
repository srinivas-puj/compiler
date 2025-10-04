export class CodeGenerator {
    private output: string;

    constructor() {
        this.output = '';
    }

    generateCode(ast: any): void {
        // Implementation for generating code from the AST goes here
        // This is a placeholder for the actual code generation logic
        this.output = 'Generated code from AST'; // Example output
    }

    getOutput(): string {
        return this.output;
    }
}