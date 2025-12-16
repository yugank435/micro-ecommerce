const DashboardCard = ({ title, value, actionText, onAction }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 flex flex-col justify-between">
      <div>
        <h3 className="text-gray-500 text-sm">{title}</h3>
        <p className="text-2xl font-semibold mt-2">{value}</p>
      </div>

      {actionText && (
        <button
          onClick={onAction}
          className="mt-4 text-sm text-blue-600 hover:underline self-start"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

export default DashboardCard;
