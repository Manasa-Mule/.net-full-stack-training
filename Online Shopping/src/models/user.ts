
export abstract class User {
    public userId: number;
    public name: string;
    public email: string;

    protected role: string;

    constructor(userId: number, name: string, email: string, role: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.role = role;
    }

    abstract displayRole(): void;

    public login(): void {
        console.log(`${this.name} logged in successfully.`);
    }
}
