
export default (name: string) => {
    const value: unknown = process.env[name];
    if (typeof value !== "string") {
        throw new Error(`process.env[${JSON.stringify(name)}] is ${typeof value} (not a string)`);
    }
    return value;
};