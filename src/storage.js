const STORAGE_KEY = "todoProjects";

export function save(projects) {
    // stringify and setItem
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function load() {
    // getItem, parse, return array or []
    try {
        const projects = localStorage.getItem(STORAGE_KEY);
        return projects ? JSON.parse(projects) : [];
    }
    catch (error) {
        console.error("Error loading projects from localStorage:", error);
        return [];
    }
}