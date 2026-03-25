export default class Telefone {

    private _ddd: string;
    private _numero: number;


    constructor(ddd: string, numero: number) {
        this._ddd = ddd;
        this._numero = numero;
    }

    get ddd(): string {
        return this._ddd;
    }

    set ddd(ddd: string) {
        this._ddd = ddd;
    }

    get numero(): number {
        return this._numero;
    }

    set numero(numero: number) {
        this._numero = numero;
    }

}