class Lexer {
    private tokens: string[] = [];

    constructor(private sourceCode: string) {}

    tokenize(): void {
        // Simple tokenizer logic (for demonstration purposes)
        this.tokens = this.sourceCode.split(/\s+/).filter(token => token.length > 0);
    }

    getTokens(): string[] {
        return this.tokens;
    }
}

export default Lexer;