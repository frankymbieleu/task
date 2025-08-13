import {useState} from 'react';

import ProjectsSidebar from "./components/ProjectsSidebar";
import NewProject from "./components/NewProject.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
function App() {
  const [projectState, setProjectsState] = useState({
    projects: [],
    selectedProjectId: undefined,
  });
  function handleStartAddProject() {
    setProjectsState((prevState) => ({
      ...prevState,
      selectedProjectId: null,
    }));
  }
function handleAddProject(projectData) {
    setProjectsState(prevState => {
      const newProject={
        ...projectData,
        id: Math.random().toString(36).substr(2, 9),  
      }
     return{
       ...prevState,
      projects: [...prevState.projects, newProject],
      selectedProjectId: newProject.id,
     }
    });
  } 


  let content;
  if (projectState.selectedProjectId === null) {
    content = <NewProject onAddProject={handleAddProject}  />;
  } else if (projectState.selectedProjectId=== undefined) {
    content = <NoProjectSelected onStartAddProject={handleStartAddProject} />;
  }  else {
 content = <h2>{projectState.selectedProjectId}</h2>;
  }
  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar onStartAddProject={handleStartAddProject} projects={projectState.projects}/>
      {content}
    </main>
  );
}

export default App;
