export interface IDisciplina {
    codigo: string;
    nome: string;
    professor: string;
}

export interface IAluno {
    _id?: string;
    ra: string;
    nome: string;
    disciplinas: IDisciplina[];
}