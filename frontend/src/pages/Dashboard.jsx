import { useEffect, useState } from "react";
import API from "../lib/api";

import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const { data } = await API.get("/tasks");

      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          AI Task Manager
        </h1>

        <TaskForm fetchTasks={fetchTasks} />

        <div className="grid md:grid-cols-2 gap-5">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;