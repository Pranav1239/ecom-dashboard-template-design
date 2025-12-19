'use client';

import { useState } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Printer, X, Edit } from 'lucide-react';
import BarcodeModal from '../../components/BarcodeModal';

type SortKey = 'name' | 'sku' | 'category' | 'subCategory' | 'productType' | 'quantity' | 'salePrice' | 'status';
type SortOrder = 'asc' | 'desc';

const productsData = [
  { id: 1, name: 'Mimo beige urban weave cushion cover 12 × 18"', images: ['/img1.jpg', '/img2.jpg', '/img3.jpg'], sku: '24HFCC269', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', quantity: 29, salePrice: 1800, status: 'Active', description: 'Beautiful handwoven cushion cover with urban weave pattern. Perfect for modern living spaces.' },
  { id: 2, name: 'White Merry Bright Cotton 16×16 Inch Embroidery Christmas Cushion Cover', images: ['/img1.jpg', '/img2.jpg'], sku: '24HFCC311', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', quantity: 24, salePrice: 600, status: 'Active', description: 'Festive Christmas cushion cover with beautiful embroidery work.' },
  { id: 3, name: 'Christmas embroidered 3D hangings – set of 5', images: ['/img1.jpg', '/img2.jpg', '/img3.jpg', '/img4.jpg'], sku: '25HFDI022', category: 'Home Furnishing', subCategory: 'Accessories', productType: 'simple', quantity: 0, salePrice: 650, status: 'Active', description: 'Set of 5 beautifully embroidered 3D Christmas hangings.' },
  { id: 4, name: 'Red Farm Fresh Cotton 16×16 Inch Embroidery Christmas Cushion Cover', images: ['/img1.jpg'], sku: '24HFCC308', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', quantity: 9, salePrice: 599, status: 'Active', description: 'Farm fresh themed Christmas cushion cover with red embroidery.' },
  { id: 5, name: 'Blue Ocean Wave Cushion Cover 18×18"', images: ['/img1.jpg', '/img2.jpg'], sku: '24HFCC270', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', quantity: 45, salePrice: 1200, status: 'Active', description: 'Ocean wave pattern cushion cover in calming blue tones.' },
  { id: 6, name: 'Green Forest Print Table Runner', images: ['/img1.jpg', '/img2.jpg', '/img3.jpg'], sku: '24HFTR101', category: 'Home Furnishing', subCategory: 'Dining', productType: 'simple', quantity: 15, salePrice: 850, status: 'Active', description: 'Beautiful forest print table runner for dining tables.' },
  { id: 7, name: 'Golden Embroidered Napkin Set of 6', images: ['/img1.jpg'], sku: '24HFNP055', category: 'Home Furnishing', subCategory: 'Dining', productType: 'simple', quantity: 0, salePrice: 450, status: 'Inactive', description: 'Elegant golden embroidered napkin set.' },
  { id: 8, name: 'Velvet Maroon Throw Pillow 20×20"', images: ['/img1.jpg', '/img2.jpg'], sku: '24HFCC312', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', quantity: 33, salePrice: 2200, status: 'Active', description: 'Luxurious velvet throw pillow in rich maroon color.' },
];

type Product = typeof productsData[0];

export default function ProductsPage() {
  const [searchName, setSearchName] = useState('');
  const [searchSku, setSearchSku] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [selectedItemType, setSelectedItemType] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [barcodeModal, setBarcodeModal] = useState<{ isOpen: boolean; productName: string; sku: string }>({
    isOpen: false,
    productName: '',
    sku: '',
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const itemsPerPage = 5;

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const openBarcodeModal = (productName: string, sku: string) => {
    setBarcodeModal({ isOpen: true, productName, sku });
  };

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
  };

  const filteredProducts = productsData.filter((product) => {
    const matchName = product.name.toLowerCase().includes(searchName.toLowerCase());
    const matchSku = product.sku.toLowerCase().includes(searchSku.toLowerCase());
    const matchCategory = !selectedCategory || product.category === selectedCategory;
    const matchSubCategory = !selectedSubCategory || product.subCategory === selectedSubCategory;
    const matchItemType = !selectedItemType || product.productType === selectedItemType;
    return matchName && matchSku && matchCategory && matchSubCategory && matchItemType;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    }
    return sortOrder === 'asc'
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const SortIcon = ({ column }: { column: SortKey }) => (
    <span className="inline-flex flex-col ml-1">
      <ChevronUp size={12} className={sortKey === column && sortOrder === 'asc' ? 'text-[#2563EB]' : 'text-gray-300'} />
      <ChevronDown size={12} className={`-mt-1 ${sortKey === column && sortOrder === 'desc' ? 'text-[#2563EB]' : 'text-gray-300'}`} />
    </span>
  );

  const categories = [...new Set(productsData.map(p => p.category))];
  const subCategories = [...new Set(productsData.map(p => p.subCategory))];

  return (
    <div style={{ backgroundColor: 'var(--background)' }} className="p-6 min-h-full">
      <div className="mb-6">
        <h1 style={{ color: 'var(--text-primary)' }} className="text-xl font-semibold font-display">Manage Products</h1>
        <p style={{ color: 'var(--text-secondary)' }} className="text-sm">View and manage your product inventory</p>
      </div>

      <div style={{ backgroundColor: 'var(--card-bg)' }} className="rounded-xl p-4 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <input 
            type="text" 
            placeholder="Enter Name" 
            value={searchName} 
            onChange={(e) => { setSearchName(e.target.value); setCurrentPage(1); }} 
            style={{ color: 'var(--text-primary)', borderColor: 'var(--card-border)' }}
            className="px-3 py-2 bg-transparent border-b text-sm placeholder-gray-400 focus:outline-none focus:border-[#2563EB] transition-colors" 
          />
          <input 
            type="text" 
            placeholder="Enter SKU" 
            value={searchSku} 
            onChange={(e) => { setSearchSku(e.target.value); setCurrentPage(1); }} 
            style={{ color: 'var(--text-primary)', borderColor: 'var(--card-border)' }}
            className="px-3 py-2 bg-transparent border-b text-sm placeholder-gray-400 focus:outline-none focus:border-[#2563EB] transition-colors" 
          />
          <select 
            value={selectedCategory} 
            onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }} 
            style={{ color: 'var(--text-primary)', borderColor: 'var(--card-border)' }}
            className="px-3 py-2 bg-transparent border-b text-sm focus:outline-none focus:border-[#2563EB] transition-colors"
          >
            <option value="">Select Category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select 
            value={selectedSubCategory} 
            onChange={(e) => { setSelectedSubCategory(e.target.value); setCurrentPage(1); }} 
            style={{ color: 'var(--text-primary)', borderColor: 'var(--card-border)' }}
            className="px-3 py-2 bg-transparent border-b text-sm focus:outline-none focus:border-[#2563EB] transition-colors"
          >
            <option value="">Select Sub Category</option>
            {subCategories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select 
            value={selectedItemType} 
            onChange={(e) => { setSelectedItemType(e.target.value); setCurrentPage(1); }} 
            style={{ color: 'var(--text-primary)', borderColor: 'var(--card-border)' }}
            className="px-3 py-2 bg-transparent border-b text-sm focus:outline-none focus:border-[#2563EB] transition-colors"
          >
            <option value="">Select Item Type</option>
            <option value="simple">Simple</option>
            <option value="variable">Variable</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderColor: 'var(--card-border)', color: 'var(--text-secondary)' }} className="text-left text-xs uppercase tracking-wider border-b">
                <th className="px-4 py-3 font-medium cursor-pointer" onClick={() => handleSort('name')}><span className="flex items-center">Product Name<SortIcon column="name" /></span></th>
                <th className="px-4 py-3 font-medium">Images</th>
                <th className="px-4 py-3 font-medium cursor-pointer" onClick={() => handleSort('sku')}><span className="flex items-center">SKU<SortIcon column="sku" /></span></th>
                <th className="px-4 py-3 font-medium cursor-pointer" onClick={() => handleSort('category')}><span className="flex items-center">Category<SortIcon column="category" /></span></th>
                <th className="px-4 py-3 font-medium cursor-pointer" onClick={() => handleSort('subCategory')}><span className="flex items-center">Sub Category<SortIcon column="subCategory" /></span></th>
                <th className="px-4 py-3 font-medium cursor-pointer" onClick={() => handleSort('productType')}><span className="flex items-center">Type<SortIcon column="productType" /></span></th>
                <th className="px-4 py-3 font-medium cursor-pointer" onClick={() => handleSort('quantity')}><span className="flex items-center font-display">Qty<SortIcon column="quantity" /></span></th>
                <th className="px-4 py-3 font-medium cursor-pointer" onClick={() => handleSort('salePrice')}><span className="flex items-center font-display">Price<SortIcon column="salePrice" /></span></th>
                <th className="px-4 py-3 font-medium cursor-pointer" onClick={() => handleSort('status')}><span className="flex items-center">Status<SortIcon column="status" /></span></th>
                <th className="px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedProducts.map((product, index) => (
                <tr key={product.id} style={{ borderColor: 'var(--card-border)' }} className={index !== paginatedProducts.length - 1 ? 'border-b border-opacity-30' : ''}>
                  <td className="px-4 py-2.5 text-sm max-w-50">
                    <button 
                      onClick={() => openProductModal(product)} 
                      className="text-[#2563EB] line-clamp-2 text-left"
                    >
                      {product.name}
                    </button>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center -space-x-2">
                      {product.images.slice(0, 3).map((_, idx) => (
                        <div key={idx} style={{ backgroundColor: 'var(--section-bg)', borderColor: 'var(--card-bg)', color: 'var(--text-muted)' }} className="w-8 h-8 rounded border-2 flex items-center justify-center text-[8px]">
                          IMG
                        </div>
                      ))}
                      {product.images.length > 3 && (
                        <div style={{ backgroundColor: 'var(--card-border)', borderColor: 'var(--card-bg)', color: 'var(--text-secondary)' }} className="w-8 h-8 rounded border-2 flex items-center justify-center text-[10px] font-medium">
                          +{product.images.length - 3}
                        </div>
                      )}
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }} className="px-4 py-2.5 text-sm">{product.sku}</td>
                  <td style={{ color: 'var(--text-secondary)' }} className="px-4 py-2.5 text-sm">{product.category}</td>
                  <td style={{ color: 'var(--text-secondary)' }} className="px-4 py-2.5 text-sm">{product.subCategory}</td>
                  <td style={{ color: 'var(--text-secondary)' }} className="px-4 py-2.5 text-sm">{product.productType}</td>
                  <td style={{ color: 'var(--text-primary)' }} className="px-4 py-2.5 text-sm font-display font-medium">{product.quantity}</td>
                  <td style={{ color: 'var(--text-primary)' }} className="px-4 py-2.5 text-sm font-display font-medium">₹{product.salePrice}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${product.status === 'Active' ? 'bg-[#16A34A]/10 text-[#16A34A]' : 'bg-gray-100 text-gray-500'}`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <button
                      onClick={() => openBarcodeModal(product.name, product.sku)}
                      className="flex items-center gap-1 px-2 py-1 text-xs text-[#2563EB] rounded transition-colors"
                    >
                      <Printer size={12} />
                      Print Barcode
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ borderColor: 'var(--card-border)' }} className="flex items-center justify-between px-4 py-3 border-t">
          <p style={{ color: 'var(--text-secondary)' }} className="text-sm">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedProducts.length)} of {sortedProducts.length} results
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} style={{ color: 'var(--text-secondary)' }} className="p-1.5 rounded disabled:opacity-40 disabled:cursor-not-allowed">
              <ChevronLeft size={18} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} style={{ color: currentPage === page ? '#FFFFFF' : 'var(--text-secondary)' }} className={`w-8 h-8 rounded text-sm font-medium ${currentPage === page ? 'bg-[#2563EB]' : ''}`}>
                {page}
              </button>
            ))}
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} style={{ color: 'var(--text-secondary)' }} className="p-1.5 rounded disabled:opacity-40 disabled:cursor-not-allowed">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div 
            className="absolute inset-0 bg-black/30 backdrop-blur-sm animate-fade-in"
            onClick={closeProductModal}
          />
          <div 
            style={{ backgroundColor: 'var(--card-bg)' }}
            className="relative w-full max-w-lg h-full overflow-y-auto shadow-2xl animate-slide-in-right rounded-l-2xl"
          >
            {/* Header */}
            <div style={{ borderColor: 'var(--card-border)', backgroundColor: 'var(--card-bg)' }} className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h2 style={{ color: 'var(--text-primary)' }} className="font-semibold font-display">Product Details</h2>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs">SKU: {selectedProduct.sku}</p>
              </div>
              <button
                onClick={closeProductModal}
                style={{ color: 'var(--text-muted)' }}
                className="p-2 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Image Gallery */}
              <div style={{ backgroundColor: 'var(--section-bg)' }} className="relative w-full aspect-video rounded-lg flex items-center justify-center mb-4 overflow-hidden">
                <span style={{ color: 'var(--text-muted)' }} className="font-display">Image {currentImageIndex + 1}</span>
                {selectedProduct.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev - 1 + selectedProduct.images.length) % selectedProduct.images.length)}
                      style={{ backgroundColor: 'var(--card-bg)', color: 'var(--text-secondary)' }}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev + 1) % selectedProduct.images.length)}
                      style={{ backgroundColor: 'var(--card-bg)', color: 'var(--text-secondary)' }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {selectedProduct.images.length > 1 && (
                <div className="flex gap-2 mb-6">
                  {selectedProduct.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      style={{ backgroundColor: 'var(--section-bg)', color: 'var(--text-muted)' }}
                      className={`w-12 h-12 rounded flex items-center justify-center text-[10px] transition-all ${
                        currentImageIndex === idx ? 'ring-2 ring-[#2563EB]' : ''
                      }`}
                    >
                      IMG
                    </button>
                  ))}
                </div>
              )}

              {/* Product Name & Status */}
              <div className="flex items-start justify-between mb-6">
                <h3 style={{ color: 'var(--text-primary)' }} className="text-lg font-semibold font-display pr-4">{selectedProduct.name}</h3>
                <span className={`px-2 py-1 rounded text-xs font-medium shrink-0 ${selectedProduct.status === 'Active' ? 'bg-[#16A34A]/10 text-[#16A34A]' : 'bg-gray-100 text-gray-500'}`}>
                  {selectedProduct.status}
                </span>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Category</p>
                  <p style={{ color: 'var(--text-primary)' }} className="text-sm">{selectedProduct.category}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Sub Category</p>
                  <p style={{ color: 'var(--text-primary)' }} className="text-sm">{selectedProduct.subCategory}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Product Type</p>
                  <p style={{ color: 'var(--text-primary)' }} className="text-sm">{selectedProduct.productType}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Quantity</p>
                  <p style={{ color: 'var(--text-primary)' }} className="text-sm font-display font-semibold">{selectedProduct.quantity}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Sale Price</p>
                  <p style={{ color: 'var(--text-primary)' }} className="text-sm font-display font-semibold">₹{selectedProduct.salePrice}</p>
                </div>
              </div>

              {/* Description */}
              <div style={{ borderColor: 'var(--card-border)' }} className="pt-4 border-t mb-6">
                <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-2">Description</p>
                <p style={{ color: 'var(--text-secondary)' }} className="text-sm">{selectedProduct.description}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    openBarcodeModal(selectedProduct.name, selectedProduct.sku);
                  }}
                  style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm border rounded-lg transition-colors"
                >
                  <Printer size={16} />
                  Print Barcode
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm bg-[#2563EB] text-white rounded-lg transition-colors">
                  <Edit size={16} />
                  Edit Product
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BarcodeModal
        isOpen={barcodeModal.isOpen}
        onClose={() => setBarcodeModal({ ...barcodeModal, isOpen: false })}
        productName={barcodeModal.productName}
        sku={barcodeModal.sku}
      />
    </div>
  );
}
