const PROJECTS_KEY = "todo-list-projects"

export function saveProjects(projects){
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
}

export function loadProjects(){
    const savedProjects = localStorage.getItem(PROJECTS_KEY);

    if(!savedProjects){
        return null;
    }
    try{
        const parsedProject = JSON.parse(savedProjects);

        if(!Array.isArray(parsedProject)){
            return null;
        };
        
        return parsedProject;
    } catch{
        return null
    }
}