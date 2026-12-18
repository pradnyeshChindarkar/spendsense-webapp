import { LoaderCircle } from "lucide-react";
import { useState } from "react";

const DeleteAlert = ({ content, onDelete, categoryType }) => {
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    setLoading(true);
    try {
      await onDelete();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <p className="text-sm">{content}</p>
      <div className="flex justify-end mt-6">
        <button
          onClick={handleDelete}
          type="button"
          disabled={loading}
          className="flex items-center cursor-pointer hover:bg-red-800/70 bg-red-800/80 text-white p-3 text-sm rounded-full"
        >
          {loading ? (
            <>
              <LoaderCircle /> Deleting...
            </>
          ) : `Delete ${categoryType}`}
        </button>
      </div>
    </div>
  );
};
export default DeleteAlert;
