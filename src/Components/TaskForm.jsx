import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";

function TaskForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isAdding, setIsAdding] = useState(false); // NEW: loader state

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title && description) {
      try {
        setIsAdding(true); // show loader
        await dispatch(addTask({ title, description })).unwrap(); // wait for async completion
        setTitle("");
        setDescription("");
      } catch (error) {
        console.error("Add Task failed:", error);
      } finally {
        setIsAdding(false); // hide loader
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        disabled={isAdding}
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Task description"
        className="w-full h-24 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        disabled={isAdding}
      />
      <button
        type="submit"
        disabled={isAdding}
        className="w-full px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 flex items-center justify-center"
      >
        {isAdding ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin">⏳</span>
            <span>Adding...</span>
          </span>
        ) : (
          "Add Task"
        )}
      </button>
    </form>
  );
}

export default TaskForm;