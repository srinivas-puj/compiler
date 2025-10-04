export interface Token {
    type: string;
    value: string;
    line: number;
    column: number;
}

export interface ASTNode {
    type: string;
    children?: ASTNode[];
    value?: string;
}

export interface CodeOutput {
    code: string;
    sourceMap?: string;
}