import { Plus } from "lucide-react";
import Dashboard from "../component/Dashboard";
import { useUser } from "../hooks/useUser";
import CategoryList from "../component/CategoryList";
import { useEffect, useState } from "react";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import Modal from "../component/Modal";
import AddCategoryForm from "../component/AddCategoryForm";

const Category = () => {
  useUser();
  const [loading, setLoading] = useState(false);
  const [categoryData, setCategoryData] = useState([]);
  const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false);
  const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const fetchCategory = async () => {
    if (loading) return;

    setLoading(true);
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_CATEGORIES);
      if (response.status === 200) {
        setCategoryData(response.data);
      }
    } catch (error) {
      console.error("Something went wrong, Please try again.", error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  const handleAddCategory = async (category) => {
    const { name, type, icon } = category;

    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }

    const categoryExists = categoryData.some((category) => {
      return category.name.toLowerCase() === name.trim().toLowerCase();
    });
    if (categoryExists) {
      toast.error("Category name already exists");
      return;
    }

    try {
      const response = await axiosConfig.post(API_ENDPOINTS.ADD_CATEGORY, {
        name,
        type,
        icon,
      });
      if (response.status === 201) {
        toast.success("Category added successfully");
        setOpenAddCategoryModal(false);
        fetchCategory();
      }
    } catch (error) {
      console.error("Error adding category", error);
      toast.error(error.response?.data?.message || "Failed to add category");
    }
  };

  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setOpenEditCategoryModal(true);
  };

  const handleUpdateCategory = async (category) => {
    const { id, name, type, icon } = category;
    if (!name.trim()) {
      toast.error("Category name already exists");
      return;
    }
    if (!id) {
      toast.error("Category not selected");
      return;
    }

    const categoryExists = categoryData.some((cat) => {
      return cat.name.toLowerCase() === name.trim().toLowerCase();
    });
    if (categoryExists) {
      toast.error("Category name already exists");
      return;
    }

    try {
      const response = await axiosConfig.put(
        API_ENDPOINTS.UPDATE_CATEGORY(id),
        {
          name,
          type,
          icon,
        },
      );

      if (response.status === 200) {
        setOpenEditCategoryModal(false);
        setSelectedCategory(null);
        toast.success("Category updated successfully");
        fetchCategory();
      }
    } catch (error) {
      console.error("Error updating the category", error);
      toast.error(
        error.response?.data?.message || "Failed to update category.",
      );
    }
  };
  return (
    <Dashboard activeMenu="Category">
      <div className="my-5 mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-semibold">All Categories</h2>
          <button
            onClick={() => setOpenAddCategoryModal(true)}
            className="cursor-pointer hover:bg-green-800/70 bg-green-800/80 text-white p-3 text-sm rounded-full flex items-center gap-1"
          >
            <Plus size={15} /> Add Category
          </button>
        </div>

        <CategoryList
          categories={categoryData}
          onEditCategory={handleEditCategory}
        />

        <Modal
          title="Add Category"
          isOpen={openAddCategoryModal}
          onClose={() => setOpenAddCategoryModal(false)}
        >
          <AddCategoryForm onAddCategory={handleAddCategory} />
        </Modal>

        <Modal
          title="Edit Category"
          isOpen={openEditCategoryModal}
          onClose={() => {
            setOpenEditCategoryModal(false);
            setSelectedCategory(null);
          }}
        >
          <AddCategoryForm
            onAddCategory={handleUpdateCategory}
            isEditing={true}
            initialCategoryData={selectedCategory}
          />
        </Modal>
      </div>
    </Dashboard>
  );
};

export default Category;
