import { useRef } from "react";

import Input from "./Input.jsx";
export default function NewProject({onAddProject}) {
  const title = useRef();
  const description = useRef();
  const dueDate = useRef();

  function handleSave() {
    const projectData = {
      title: title.current.value,
      description: description.current.value,
      dueDate: dueDate.current.value,
    };
    if (!projectData.title || !projectData.description || !projectData.dueDate) {
      alert("Please fill in all fields.");
      return; 
    }

    onAddProject(projectData);
    title.current.value = "";
    description.current.value = "";
    dueDate.current.value = "";
  }

  return (
    <div className="w-[35rem] mt-16">
      <menu className="flex justify-end items-center gap-4 my-4">
        <li>
          <button className="text-stone-800 hover:text-stone-950">
            Cancel
          </button>
        </li>
        <li>
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
          >
            Save
          </button>
        </li>
      </menu>
      <div>
        <Input type="text" ref={title} label="Title" />
        <Input ref={description} label="Description" textarea />
        <Input type="date" ref={dueDate} label="Due Date" />
      </div>
    </div>
  );
}
