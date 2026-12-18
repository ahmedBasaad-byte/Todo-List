export function createProject(name,todos = [] , id = crypto.randomUUID()){
    return {
        name,
        todos,
        id
    }
}