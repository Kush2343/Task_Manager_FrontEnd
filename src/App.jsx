import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTasks,
  addTask,
  updateTask,
  deleteTask,
} from "./redux/taskSlice";

import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import Loader from "./Components/Loader";

function App() {
  const dispatch = useDispatch();
  const { items: tasks, loading } = useSelector((state) => state.tasks);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleAdd = async (title, description) => {
    try {
      setIsProcessing(true);
      await dispatch(addTask({ title, description })).unwrap();
    } catch (error) {
      console.error("Add task failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUpdate = async (id, title, description) => {
    try {
      setIsProcessing(true);
      await dispatch(updateTask({ id, title, description })).unwrap();
    } catch (error) {
      console.error("Update task failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setIsProcessing(true);
      await dispatch(deleteTask(id)).unwrap();
    } catch (error) {
      console.error("Delete task failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="relative flex h-screen bg-gray-100 items-center">
      {(isProcessing || loading) && (
        <div className="absolute inset-0 bg-white bg-opacity-60 z-50 flex items-center justify-center">
          <Loader />
        </div>
      )}

      <div className="w-full max-w-2xl mx-auto p-6 z-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Task Manager
        </h1>

        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="p-6 border-b">
            <TaskForm onAddTask={handleAdd} />
          </div>

          <TaskList
            tasks={tasks}
            onUpdateTask={handleUpdate}
            onDeleteTask={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default App;