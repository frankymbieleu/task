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
  let content;
  if (projectState.selectedProjectId === null) {
    content = <NewProject  />;
  } else if (projectState.selectedProjectId=== undefined) {
    content = <NoProjectSelected onStartAddProject={handleStartAddProject} />;
  }  
  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar onStartAddProject={handleStartAddProject} />
      {content}
    </main>
  );
}

export default App;
