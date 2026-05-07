const categoryColors = {
  Coding: "bg-blue-100 text-blue-700",
  Personal: "bg-pink-100 text-pink-700",
  Finance: "bg-green-100 text-green-700",
  Health: "bg-red-100 text-red-700",
  Education: "bg-yellow-100 text-yellow-700",
  Work: "bg-purple-100 text-purple-700",
  Other: "bg-gray-100 text-gray-700",
};

const TaskCard = ({ task }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-bold">
          {task.title}
        </h2>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            categoryColors[task.category] ||
            categoryColors.Other
          }`}
        >
          {task.category}
        </span>
      </div>

      <p className="text-gray-600 mb-4">
        {task.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">
          Difficulty
        </span>

        <span className="font-bold text-lg">
          {task.difficulty}/10
        </span>
      </div>
    </div>
  );
};

export default TaskCard;