'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Edit, Printer, ChevronLeft, ChevronRight } from 'lucide-react';
import BarcodeModal from '../../../components/BarcodeModal';

const productsData = [
  { id: 1, name: 'Mimo beige urban weave cushion cover 12 × 18"', images: ['/img1.jpg', '/img2.jpg', '/img3.jpg'], sku: '24HFCC269', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', brand: '—', quantity: 29, salePrice: 1800, status: 'Active', description: 'Beautiful handwoven cushion cover with urban weave pattern. Perfect for modern living spaces.' },
  { id: 2, name: 'White Merry Bright Cotton 16×16 Inch Embroidery Christmas Cushion Cover', images: ['/img1.jpg', '/img2.jpg'], sku: '24HFCC311', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', brand: '—', quantity: 24, salePrice: 600, status: 'Active', description: 'Festive Christmas cushion cover with beautiful embroidery work.' },
  { id: 3, name: 'Christmas embroidered 3D hangings – set of 5', images: ['/img1.jpg', '/img2.jpg', '/img3.jpg', '/img4.jpg'], sku: '25HFDI022', category: 'Home Furnishing', subCategory: 'Accessories', productType: 'simple', brand: 'Ratan Cart', quantity: 0, salePrice: 650, status: 'Active', description: 'Set of 5 beautifully embroidered 3D Christmas hangings.' },
  { id: 4, name: 'Red Farm Fresh Cotton 16×16 Inch Embroidery Christmas Cushion Cover', images: ['/img1.jpg'], sku: '24HFCC308', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', brand: '—', quantity: 9, salePrice: 599, status: 'Active', description: 'Farm fresh themed Christmas cushion cover with red embroidery.' },
  { id: 5, name: 'Blue Ocean Wave Cushion Cover 18×18"', images: ['/img1.jpg', '/img2.jpg'], sku: '24HFCC270', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', brand: '—', quantity: 45, salePrice: 1200, status: 'Active', description: 'Ocean wave pattern cushion cover in calming blue tones.' },
  { id: 6, name: 'Green Forest Print Table Runner', images: ['/img1.jpg', '/img2.jpg', '/img3.jpg'], sku: '24HFTR101', category: 'Home Furnishing', subCategory: 'Dining', productType: 'simple', brand: 'Ratan Cart', quantity: 15, salePrice: 850, status: 'Active', description: 'Beautiful forest print table runner for dining tables.' },
  { id: 7, name: 'Golden Embroidered Napkin Set of 6', images: ['/img1.jpg'], sku: '24HFNP055', category: 'Home Furnishing', subCategory: 'Dining', productType: 'simple', brand: '—', quantity: 0, salePrice: 450, status: 'Inactive', description: 'Elegant golden embroidered napkin set.' },
  { id: 8, name: 'Velvet Maroon Throw Pillow 20×20"', images: ['/img1.jpg', '/img2.jpg'], sku: '24HFCC312', category: 'Home Furnishing', subCategory: 'Living Room Linen', productType: 'simple', brand: '—', quantity: 33, salePrice: 2200, status: 'Active', description: 'Luxurious velvet throw pillow in rich maroon color.' },
];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = Number(params.id);
  const product = productsData.find(p => p.id === productId);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showBarcodeModal, setShowBarcodeModal] = useState(false);

  if (!product) {
    return (
      <div style={{ backgroundColor: 'var(--background)' }} className="p-6 min-h-full">
        <div className="text-center py-12">
          <p style={{ color: 'var(--text-secondary)' }}>Product not found</p>
          <Link href="/products" className="text-[#2563EB] mt-2 inline-block">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div style={{ backgroundColor: 'var(--background)' }} className="p-6 min-h-full">
      <div className="mb-6">
        <Link href="/products" style={{ color: 'var(--text-secondary)' }} className="inline-flex items-center gap-2 mb-4 text-sm">
          <ArrowLeft size={16} />
          Back to Products
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 style={{ color: 'var(--text-primary)' }} className="text-xl font-semibold font-display">{product.name}</h1>
            <p style={{ color: 'var(--text-secondary)' }} className="text-sm">SKU: {product.sku}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowBarcodeModal(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2563EB] border border-[#2563EB] rounded-lg transition-colors"
            >
              <Printer size={16} />
              Print Barcode
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-[#2563EB] text-white rounded-lg transition-colors">
              <Edit size={16} />
              Edit Product
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1">
          <div style={{ backgroundColor: 'var(--card-bg)' }} className="rounded-xl p-6">
            <div style={{ backgroundColor: 'var(--section-bg)', color: 'var(--text-muted)' }} className="relative w-full aspect-square rounded-lg flex items-center justify-center text-lg mb-4 overflow-hidden">
              <span className="font-display">Image {currentImageIndex + 1}</span>
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    style={{ backgroundColor: 'var(--card-bg)', color: 'var(--text-secondary)' }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={nextImage}
                    style={{ backgroundColor: 'var(--card-bg)', color: 'var(--text-secondary)' }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 mb-4">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    style={{ backgroundColor: 'var(--section-bg)', color: 'var(--text-muted)' }}
                    className={`w-14 h-14 rounded flex items-center justify-center text-[10px] transition-all ${
                      currentImageIndex === idx ? 'ring-2 ring-[#2563EB]' : ''
                    }`}
                  >
                    IMG
                  </button>
                ))}
              </div>
            )}

            <span className={`px-3 py-1 rounded text-sm font-medium ${product.status === 'Active' ? 'bg-[#16A34A]/10 text-[#16A34A]' : 'bg-gray-100 text-gray-500'}`}>
              {product.status}
            </span>
          </div>
        </div>

        <div className="col-span-2">
          <div style={{ backgroundColor: 'var(--card-bg)' }} className="rounded-xl p-6">
            <h2 style={{ color: 'var(--text-primary)' }} className="text-lg font-semibold mb-4 font-display">Product Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Category</p>
                <p style={{ color: 'var(--text-primary)' }} className="text-sm">{product.category}</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Sub Category</p>
                <p style={{ color: 'var(--text-primary)' }} className="text-sm">{product.subCategory}</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Product Type</p>
                <p style={{ color: 'var(--text-primary)' }} className="text-sm">{product.productType}</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Brand</p>
                <p style={{ color: 'var(--text-primary)' }} className="text-sm">{product.brand}</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Quantity</p>
                <p style={{ color: 'var(--text-primary)' }} className="text-sm font-display font-semibold">{product.quantity}</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Sale Price</p>
                <p style={{ color: 'var(--text-primary)' }} className="text-sm font-display font-semibold">₹{product.salePrice}</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-1">Total Images</p>
                <p style={{ color: 'var(--text-primary)' }} className="text-sm font-display font-medium">{product.images.length}</p>
              </div>
            </div>
            <div style={{ borderColor: 'var(--card-border)' }} className="mt-6 pt-6 border-t">
              <p style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-2">Description</p>
              <p style={{ color: 'var(--text-secondary)' }} className="text-sm">{product.description}</p>
            </div>
          </div>
        </div>
      </div>

      <BarcodeModal
        isOpen={showBarcodeModal}
        onClose={() => setShowBarcodeModal(false)}
        productName={product.name}
        sku={product.sku}
      />
    </div>
  );
}
