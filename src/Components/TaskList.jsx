// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { updateTask, deleteTask } from "../redux/taskSlice";

// function TaskList() {
//   const dispatch = useDispatch();
//   const { items: tasks } = useSelector((state) => state.tasks);

//   const [editingId, setEditingId] = useState(null);
//   const [editTitle, setEditTitle] = useState("");
//   const [editDescription, setEditDescription] = useState("");
//   const [isUpdating, setIsUpdating] = useState(false); // for update button
//   const [deletingId, setDeletingId] = useState(null); // for delete button

//   const handleEdit = (task) => {
//     setEditingId(task._id);
//     setEditTitle(task.title);
//     setEditDescription(task.description);
//   };

//   const handleUpdate = async () => {
//     if (editingId && editTitle && editDescription) {
//       try {
//         setIsUpdating(true);
//         await dispatch(
//           updateTask({ id: editingId, title: editTitle, description: editDescription })
//         ).unwrap();
//         setEditingId(null); // close edit mode on success
//       } catch (error) {
//         console.error("Update failed:", error);
//       } finally {
//         setIsUpdating(false);
//       }
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       setDeletingId(id);
//       await dispatch(deleteTask(id)).unwrap();
//     } catch (error) {
//       console.error("Delete failed:", error);
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   return (
//     <ul className="divide-y divide-gray-200 h-[225px] overflow-y-scroll">
//       {tasks.map((task) => (
//         <li key={task._id} className="p-4 hover:bg-gray-50">
//           {editingId === task._id ? (
//             <div className="space-y-4">
//               <input
//                 type="text"
//                 value={editTitle}
//                 onChange={(e) => setEditTitle(e.target.value)}
//                 className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isUpdating}
//               />
//               <textarea
//                 value={editDescription}
//                 onChange={(e) => setEditDescription(e.target.value)}
//                 className="w-full h-24 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isUpdating}
//               />
//               <div className="flex space-x-2 items-center">
//                 <button
//                   onClick={handleUpdate}
//                   disabled={isUpdating}
//                   className="px-4 py-2 text-white bg-green-500 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 flex items-center justify-center"
//                 >
//                   {isUpdating ? (
//                     <span className="flex items-center gap-2">
//                       <span className="animate-spin">⏳</span>
//                       <span>Uploading...</span>
//                     </span>
//                   ) : (
//                     "Update"
//                   )}
//                 </button>
//                 <button
//                   onClick={() => setEditingId(null)}
//                   disabled={isUpdating}
//                   className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <div>
//               <h3 className="text-lg font-medium text-gray-800">{task.title}</h3>
//               <p className="mt-1 text-gray-600">{task.description}</p>
//               <div className="mt-4 flex space-x-2">
//                 <button
//                   onClick={() => handleEdit(task)}
//                   className="px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   disabled={deletingId === task._id}
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => handleDelete(task._id)}
//                   disabled={deletingId === task._id}
//                   className="px-4 py-2 text-white bg-red-500 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50 flex items-center justify-center"
//                 >
//                   {deletingId === task._id ? (
//                     <span className="flex items-center gap-2">
//                       <span className="animate-spin">⏳</span>
//                       <span>Deleting...</span>
//                     </span>
//                   ) : (
//                     "Delete"
//                   )}
//                 </button>
//               </div>
//             </div>
//           )}
//         </li>
//       ))}
//     </ul>
//   );
// }

// export default TaskList;

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateTask, deleteTask } from "../redux/taskSlice";
import Editor from "@monaco-editor/react"; // optional, for code-like editing
import { Copy, Check, ChevronDownIcon, EyeIcon } from "lucide-react";

function TaskList() {
  const dispatch = useDispatch();
  const { items: tasks } = useSelector((state) => state.tasks);

  const [selectedTask, setSelectedTask] = useState(null); // task currently in modal
  const [editMode, setEditMode] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [copied, setCopied] = useState(false);

  // open modal
  const openModal = (task) => {
    setSelectedTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditMode(false);
  };

  // close modal
  const closeModal = () => {
    setSelectedTask(null);
    setEditMode(false);
  };

  const handleUpdate = async () => {
    if (selectedTask && editTitle && editDescription) {
      try {
        setIsUpdating(true);
        await dispatch(
          updateTask({
            id: selectedTask._id,
            title: editTitle,
            description: editDescription,
          })
        ).unwrap();
        setEditMode(false);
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
      closeModal();
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopy = async () => {
    if (!selectedTask?.description) return;
    await navigator.clipboard.writeText(selectedTask.description);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      {/* Task list */}
      <ul className="divide-y divide-gray-200 h-[225px] overflow-y-scroll">
        {tasks.map((task) => (
          <li
            key={task._id}
            className="p-4 hover:bg-gray-50 cursor-pointer"
            onClick={() => openModal(task)}
          >
            <h3 className="text-lg font-semibold text-gray-800 flex justify-between">
              {task.title}{" "}
              <EyeIcon className="bg-blue-500 p-1 rounded-md text-white font-bold" />
            </h3>
          </li>
        ))}
      </ul>

      {/* Fullscreen Modal */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white w-full h-full max-w-5xl mx-auto rounded-lg shadow-lg flex flex-col overflow-hidden relative">
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b bg-gray-100">
              {editMode ? (
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <h2 className="text-xl font-semibold text-gray-800">
                  {selectedTask.title}
                </h2>
              )}

              <button
                onClick={closeModal}
                className="text-gray-600 hover:text-gray-900 text-2xl font-bold px-3 cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Body */}
            {/* Body */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 relative">
              {editMode ? (
                <div className="h-full">
                  <Editor
                    height="100%"
                    defaultLanguage="javascript"
                    theme="vs-dark"
                    value={editDescription}
                    onChange={(value) => setEditDescription(value)}
                    options={{
                      fontSize: 14,
                      minimap: { enabled: false },
                      readOnly: isUpdating,
                    }}
                  />
                </div>
              ) : (
                <div className="relative h-full">
                  {/* ✅ Copy button (top-right) */}
                  <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 bg-gray-800 text-white p-2 rounded-md hover:bg-gray-700 transition flex items-center gap-1"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-green-400" />
                        <span className="text-xs">Copied</span>
                      </>
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  {/* ✅ Code/description display */}
                  <pre className="bg-gray-900 text-white p-4 rounded-md h-full overflow-auto whitespace-pre-wrap text-sm">
                    {selectedTask.description}
                  </pre>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t flex justify-between bg-gray-100">
              {editMode ? (
                <div className="flex space-x-2">
                  <button
                    onClick={handleUpdate}
                    disabled={isUpdating}
                    className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:opacity-50"
                  >
                    {isUpdating ? "Updating..." : "Save"}
                  </button>
                  <button
                    onClick={() => setEditMode(false)}
                    className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={() => setEditMode(true)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(selectedTask._id)}
                    disabled={deletingId === selectedTask._id}
                    className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 disabled:opacity-50"
                  >
                    {deletingId === selectedTask._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TaskList;
