import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';
import {
    Plus,
    Package,
    Trash2,
    Edit,
    Search,
    Image as ImageIcon,
    Tag,
    X,
    ChevronDown,
    ChevronUp,
    Palette
} from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { getImageUrl } from '../../utils/imageHelper';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const handleImageError = (e) => {
        e.target.style.opacity = '0.5';
        e.target.src = 'https://placehold.co/400x400?text=Image+Not+Found';
    };

    // Add Product Form State
    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        description: '',
        category: '',
        basePrice: '',
        moq: 10,
        mainImage: null, // Now holds File object or URL string
        variants: [] // { colorName, colorHex, stock, imageUrl: File or string }
    });

    const [mainImagePreview, setMainImagePreview] = useState('');
    const [variantPreviews, setVariantPreviews] = useState([]);

    const resetForm = () => {
        setFormData({
            name: '', slug: '', description: '', category: '',
            basePrice: '', moq: 10, mainImage: null, variants: []
        });
        setMainImagePreview('');
        setVariantPreviews([]);
        setIsEditing(false);
        setEditingId(null);
        setShowForm(false);
    };

    const fetchData = async () => {
        try {
            setLoading(true);
            const [prodRes, catRes] = await Promise.all([
                api.get('/products'),
                api.get('/products/categories')
            ]);
            setProducts(prodRes.data.data.products || prodRes.data.data);
            setCategories(catRes.data.data);
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error('Failed to load products or categories');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            slug: product.slug,
            description: product.description || '',
            category: product.category?._id || product.category,
            basePrice: product.basePrice,
            moq: product.moq,
            mainImage: product.mainImage,
            variants: product.variants.map(v => ({
                colorName: v.colorName,
                colorHex: v.colorHex || '#000000',
                stock: v.stock,
                imageUrl: v.images?.[0] || ''
            }))
        });
        setMainImagePreview(getImageUrl(product.mainImage));
        setVariantPreviews(product.variants.map(v => getImageUrl(v.images?.[0])));
        setEditingId(product._id);
        setIsEditing(true);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleAddVariant = () => {
        setFormData({
            ...formData,
            variants: [...formData.variants, { colorName: '', colorHex: '#000000', stock: 0, imageUrl: null }]
        });
        setVariantPreviews([...variantPreviews, '']);
    };

    const handleRemoveVariant = (index) => {
        const newVariants = formData.variants.filter((_, i) => i !== index);
        const newPreviews = variantPreviews.filter((_, i) => i !== index);
        setFormData({ ...formData, variants: newVariants });
        setVariantPreviews(newPreviews);
    };

    const handleVariantChange = (index, field, value) => {
        const newVariants = [...formData.variants];
        newVariants[index] = { ...newVariants[index], [field]: value };
        setFormData({ ...formData, variants: newVariants });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.category) return toast.error('Please select a category');
        if (formData.variants.length === 0) return toast.error('Add at least one color variant');

        try {
            setSubmitting(true);

            const data = new FormData();
            data.append('name', formData.name);
            data.append('slug', formData.slug);
            data.append('description', formData.description);
            data.append('category', formData.category);
            data.append('basePrice', formData.basePrice);
            data.append('moq', formData.moq);

            // Handle main image: can be File or existing URL string
            if (formData.mainImage instanceof File) {
                data.append('mainImage', formData.mainImage);
            } else {
                data.append('mainImage', formData.mainImage); // URL string
            }

            // Prepare variants for JSON stringification
            // We'll replace the File objects with placeholders in the JSON
            const variantsMetadata = formData.variants.map((v, index) => {
                const variantData = {
                    colorName: v.colorName,
                    colorHex: v.colorHex,
                    stock: Number(v.stock),
                    hasFile: v.imageUrl instanceof File
                };

                if (v.imageUrl instanceof File) {
                    data.append('variantImages', v.imageUrl);
                    variantData.images = []; // Backend will populate this
                } else {
                    variantData.images = [v.imageUrl]; // Keep existing URL
                }

                return variantData;
            });

            data.append('variants', JSON.stringify(variantsMetadata));

            const config = {
                headers: { 'Content-Type': 'multipart/form-data' }
            };

            if (isEditing) {
                await api.patch(`/products/${editingId}`, data, config);
                toast.success('Product updated successfully!');
            } else {
                await api.post('/products', data, config);
                toast.success('Product created successfully!');
            }

            resetForm();
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || `Failed to ${isEditing ? 'update' : 'create'} product`);
        } finally {
            setSubmitting(false);
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading && !showForm) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Product Management</h1>
                    <p className="text-sm text-gray-500">Manage your wholesale catalog and stock levels.</p>
                </div>
                <Button onClick={() => { isEditing ? resetForm() : setShowForm(!showForm) }} variant="primary" className="flex items-center">
                    {isEditing ? (
                        <>
                            <X size={18} className="mr-2" />
                            Cancel Edit
                        </>
                    ) : (
                        <>
                            <Plus size={18} className="mr-2" />
                            Add New Product
                        </>
                    )}
                </Button>
            </div>

            {/* Complex Add Product Form */}
            {showForm && (
                <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="bg-gray-50 px-8 py-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-800">{isEditing ? 'Editing Wholesale Product' : 'Create New Wholesale Product'}</h3>
                        <button onClick={resetForm} className="text-gray-400 hover:text-gray-600">
                            <X size={24} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-8">
                        {/* Section 1: Basic Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                                <Input
                                    label="Product Name"
                                    name="productName"
                                    placeholder="e.g. Premium Leather Handbag"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <Input
                                label="URL Slug"
                                name="productSlug"
                                placeholder="premium-leather-bag"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/ /g, '-') })}
                                required
                            />
                            <div className="lg:col-span-3">
                                <label className="block text-sm font-bold text-gray-700 mb-1.5">Product Description</label>
                                <textarea
                                    name="productDescription"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none min-h-[100px]"
                                    placeholder="Detailed features and specs..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1.5">Category</label>
                                <select
                                    name="category"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 bg-white"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    required
                                >
                                    <option value="">Select Category</option>
                                    {categories.map(cat => (
                                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <Input
                                label="Base Price (₹)"
                                name="basePrice"
                                type="number"
                                placeholder="Price per unit"
                                value={formData.basePrice}
                                onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                                required
                            />
                            <Input
                                label="Min. Order Qty (MOQ)"
                                name="moq"
                                type="number"
                                value={formData.moq}
                                onChange={(e) => setFormData({ ...formData, moq: e.target.value })}
                                required
                            />
                            <div className="lg:col-span-3 space-y-2">
                                <label className="block text-sm font-bold text-gray-700 mb-1.5">Main Thumbnail Image</label>
                                <input
                                    type="file"
                                    name="mainImage"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            setFormData({ ...formData, mainImage: file });
                                            setMainImagePreview(URL.createObjectURL(file));
                                        }
                                    }}
                                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
                                />
                                {mainImagePreview && (
                                    <div className="mt-2">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Preview</p>
                                        <img
                                            src={mainImagePreview}
                                            alt="Preview"
                                            className="h-20 w-20 object-cover rounded-xl border border-gray-100 shadow-sm"
                                            onError={(e) => e.target.style.display = 'none'}
                                            onLoad={(e) => e.target.style.display = 'block'}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Section 2: Variant Manager */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                <h4 className="font-bold text-gray-800 flex items-center">
                                    <Palette size={18} className="mr-2 text-primary-600" />
                                    Color Variants & Stock
                                </h4>
                                <Button type="button" onClick={handleAddVariant} size="sm" variant="outline">
                                    + Add Variant
                                </Button>
                            </div>

                            {formData.variants.length === 0 ? (
                                <p className="text-center py-8 text-gray-400 italic bg-gray-50 rounded-2xl border border-dashed">
                                    No variants added yet. At least one variant is required.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {formData.variants.map((variant, index) => (
                                        <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-gray-50 p-4 rounded-2xl items-end relative group">
                                            <div className="md:col-span-3">
                                                <Input
                                                    label="Color Name"
                                                    placeholder="Maroon"
                                                    value={variant.colorName}
                                                    onChange={(e) => handleVariantChange(index, 'colorName', e.target.value)}
                                                    required
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-xs font-bold text-gray-500 mb-1 tracking-wider uppercase">Hex Code</label>
                                                <div className="flex items-center space-x-2">
                                                    <input
                                                        type="color"
                                                        className="h-10 w-10 p-0 border-0 rounded cursor-pointer bg-transparent"
                                                        value={variant.colorHex}
                                                        onChange={(e) => handleVariantChange(index, 'colorHex', e.target.value)}
                                                    />
                                                    <span className="text-sm font-mono uppercase text-gray-600">{variant.colorHex}</span>
                                                </div>
                                            </div>
                                            <div className="md:col-span-2">
                                                <Input
                                                    label="Stock"
                                                    type="number"
                                                    value={variant.stock}
                                                    onChange={(e) => handleVariantChange(index, 'stock', e.target.value)}
                                                    required
                                                />
                                            </div>
                                            <div className="md:col-span-4 space-y-1">
                                                <label className="block text-xs font-bold text-gray-500 mb-1 tracking-wider uppercase">Variant Image</label>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const file = e.target.files[0];
                                                        if (file) {
                                                            handleVariantChange(index, 'imageUrl', file);
                                                            const newPreviews = [...variantPreviews];
                                                            newPreviews[index] = URL.createObjectURL(file);
                                                            setVariantPreviews(newPreviews);
                                                        }
                                                    }}
                                                    className="w-full text-xs text-gray-500 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                                />
                                                {variantPreviews[index] && (
                                                    <img
                                                        src={variantPreviews[index]}
                                                        alt="V-Preview"
                                                        className="h-10 w-10 object-cover rounded-lg border border-gray-200"
                                                        onError={(e) => e.target.style.display = 'none'}
                                                        onLoad={(e) => e.target.style.display = 'block'}
                                                    />
                                                )}
                                            </div>
                                            <div className="md:col-span-1 flex justify-center pb-4">
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveVariant(index)}
                                                    className="text-red-400 hover:text-red-600 transition-colors"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-100">
                            <Button type="button" variant="outline" onClick={resetForm}>Discard</Button>
                            <Button type="submit" variant="primary" className="px-12 py-3 text-lg" loading={submitting}>
                                {isEditing ? 'Update Product' : 'Save Product'}
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            {/* Search & List */}
            <div className="space-y-4">
                <div className="flex items-center bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm w-full max-w-md">
                    <Search className="text-gray-400 mr-2" size={20} />
                    <input
                        type="text"
                        placeholder="Search products by name or brand..."
                        className="bg-transparent border-0 focus:ring-0 outline-none w-full text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-100">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Product</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Category</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Pricing</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Total Stock</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredProducts.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                            No products found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredProducts.map((p) => (
                                        <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <img src={getImageUrl(p.mainImage)} alt={p.name} onError={handleImageError} className="w-12 h-12 rounded-lg object-cover border border-gray-100" />
                                                    <div className="ml-4">
                                                        <div className="text-sm font-bold text-gray-900">{p.name}</div>
                                                        <div className="text-[10px] text-gray-400 font-mono">ID: {p._id.slice(-6).toUpperCase()}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold">
                                                    {p.category?.name || 'Retail'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-black text-gray-900">₹{p.basePrice?.toLocaleString()}</div>
                                                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">MOQ: {p.moq} units</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className={`w-2 h-2 rounded-full mr-2 ${p.totalStock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                                    <span className="text-sm font-medium text-gray-700">{p.totalStock || 0} units</span>
                                                </div>
                                                <div className="text-[10px] text-gray-400">{p.variants?.length || 0} variants</div>
                                            </td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button
                                                    onClick={() => handleEdit(p)}
                                                    className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                                >
                                                    <Edit size={18} />
                                                </button>
                                                <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminProducts;
