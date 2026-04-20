import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';
import {
    Plus,
    Edit,
    Trash2,
    Layers,
    Image as ImageIcon,
    X
} from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { getImageUrl } from '../../utils/imageHelper';

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '', image: '' });
    const [editingId, setEditingId] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    const resetForm = () => {
        setFormData({ name: '', description: '', image: '' });
        setIsEditing(false);
        setEditingId(null);
        setShowForm(false);
    };

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await api.get('/products/categories');
            setCategories(response.data.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
            toast.error('Failed to load categories');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.patch(`/products/categories/${editingId}`, formData);
                toast.success('Category updated successfully');
            } else {
                await api.post('/products/categories', formData);
                toast.success('Category created successfully');
            }
            resetForm();
            fetchCategories();
        } catch (error) {
            toast.error(error.response?.data?.message || `Failed to ${isEditing ? 'update' : 'create'} category`);
        }
    };

    const handleEdit = (cat) => {
        setFormData({
            name: cat.name,
            description: cat.description || '',
            image: cat.image || ''
        });
        setEditingId(cat._id);
        setIsEditing(true);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to deactivate this category?')) return;
        try {
            await api.delete(`/products/categories/${id}`);
            toast.success('Category deactivated');
            fetchCategories();
        } catch (error) {
            toast.error('Failed to delete category');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Category Management</h1>
                <Button onClick={() => { isEditing ? resetForm() : setShowForm(!showForm) }} variant="primary" className="flex items-center">
                    {isEditing ? (
                        <>
                            <X size={18} className="mr-2" />
                            Cancel Edit
                        </>
                    ) : (
                        <>
                            <Plus size={18} className="mr-2" />
                            New Category
                        </>
                    )}
                </Button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-2xl border border-primary-100 shadow-sm animate-in fade-in slide-in-from-top-4">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold flex items-center text-primary-700">
                            <Layers size={20} className="mr-2" />
                            {isEditing ? 'Edit Category' : 'Create New Category'}
                        </h3>
                        <button onClick={resetForm} className="text-gray-400 hover:text-gray-600">
                            <X size={20} />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Category Name"
                            name="categoryName"
                            placeholder="e.g. SSD Storage"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <div className="space-y-1">
                            <Input
                                label="Image URL"
                                name="categoryImage"
                                placeholder="https://example.com/cat.jpg"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            />
                            {formData.image && (
                                <img
                                    src={getImageUrl(formData.image)}
                                    alt="Preview"
                                    className="h-10 w-10 object-cover rounded-lg border border-gray-100 shadow-sm"
                                    onError={(e) => e.target.style.display = 'none'}
                                    onLoad={(e) => e.target.style.display = 'block'}
                                />
                            )}
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Description</label>
                            <textarea
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none"
                                placeholder="Describe the category..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                rows="3"
                            />
                        </div>
                        <div className="md:col-span-2 flex justify-end space-x-3">
                            <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>
                            <Button type="submit" variant="primary">{isEditing ? 'Update Category' : 'Create Category'}</Button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.length === 0 ? (
                    <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-dashed border-gray-200">
                        No categories found.
                    </div>
                ) : (
                    categories.map((cat) => (
                        <div key={cat._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="h-40 bg-gray-50 relative overflow-hidden">
                                {cat.image ? (
                                    <img src={getImageUrl(cat.image)} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                                        <ImageIcon size={48} />
                                    </div>
                                )}
                                <div className="absolute top-3 right-3 flex space-x-2">
                                    <button
                                        onClick={() => handleEdit(cat)}
                                        className="p-2 bg-white/90 backdrop-blur rounded-lg shadow-sm text-primary-600 hover:bg-white transition-colors"
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(cat._id)}
                                        className="p-2 bg-white/90 backdrop-blur rounded-lg shadow-sm text-red-600 hover:bg-white transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-gray-900 text-lg mb-1">{cat.name}</h3>
                                <p className="text-sm text-gray-500 line-clamp-2">{cat.description || 'No description provided.'}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default AdminCategories;
