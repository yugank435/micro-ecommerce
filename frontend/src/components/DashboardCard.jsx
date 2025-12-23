const DashboardCard = ({ title, value, actionText, onAction }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div>
        <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wide">{title}</h3>
        <p className="text-3xl font-bold mt-4 text-gray-800">{value}</p>
      </div>

      {actionText && (
        <button
          onClick={onAction}
          className="mt-6 text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline self-start transition-colors duration-200"
        >
          {actionText} →
        </button>
      )}
    </div>
  );
};

export default DashboardCard;