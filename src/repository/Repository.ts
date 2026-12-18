import fs from "node:fs";

export default class Repository<T> {
    private readonly filepath: string;

    constructor(filepath: string) {
        this.filepath = filepath
        if (!fs.existsSync(filepath)) {
            fs.writeFileSync(
                filepath,
                JSON.stringify([], null, 2)
            )
        };
    }
    
    readFile(): T[] {
        const file = fs.readFileSync(this.filepath, "utf-8");
        return JSON.parse(file) as T[]
    }
    saveFile(data: T[]): void {
        fs.writeFileSync(this.filepath, JSON.stringify(data, null, 2));
    }
}