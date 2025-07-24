import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateTask, deleteTask } from "../redux/taskSlice";

function TaskList() {
  const dispatch = useDispatch();
  const { items: tasks } = useSelector((state) => state.tasks);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [isUpdating, setIsUpdating] = useState(false); // for update button
  const [deletingId, setDeletingId] = useState(null); // for delete button

  const handleEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const handleUpdate = async () => {
    if (editingId && editTitle && editDescription) {
      try {
        setIsUpdating(true);
        await dispatch(
          updateTask({ id: editingId, title: editTitle, description: editDescription })
        ).unwrap();
        setEditingId(null); // close edit mode on success
      } catch (error) {
        console.error("Update failed:", error);
      } finally {
        setIsUpdating(false);
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      await dispatch(deleteTask(id)).unwrap();
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <ul className="divide-y divide-gray-200 h-[225px] overflow-y-scroll">
      {tasks.map((task) => (
        <li key={task._id} className="p-4 hover:bg-gray-50">
          {editingId === task._id ? (
            <div className="space-y-4">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isUpdating}
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full h-24 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isUpdating}
              />
              <div className="flex space-x-2 items-center">
                <button
                  onClick={handleUpdate}
                  disabled={isUpdating}
                  className="px-4 py-2 text-white bg-green-500 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 flex items-center justify-center"
                >
                  {isUpdating ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin">⏳</span>
                      <span>Uploading...</span>
                    </span>
                  ) : (
                    "Update"
                  )}
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  disabled={isUpdating}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-medium text-gray-800">{task.title}</h3>
              <p className="mt-1 text-gray-600">{task.description}</p>
              <div className="mt-4 flex space-x-2">
                <button
                  onClick={() => handleEdit(task)}
                  className="px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={deletingId === task._id}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  disabled={deletingId === task._id}
                  className="px-4 py-2 text-white bg-red-500 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50 flex items-center justify-center"
                >
                  {deletingId === task._id ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin">⏳</span>
                      <span>Deleting...</span>
                    </span>
                  ) : (
                    "Delete"
                  )}
                </button>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
