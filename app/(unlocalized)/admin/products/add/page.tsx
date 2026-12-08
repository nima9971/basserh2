
'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { Button } from '../../../../../components/ui/Button';
import { ArrowLeft, Save, ShoppingBag, Upload, X, Loader2, Link as LinkIcon, FileImage, CheckCircle } from 'lucide-react';
import { Product } from '../../../../../types';

import { useRouter, useSearchParams } from 'next/navigation';
import { products } from '../../../../../data/products';

export default function AddProductPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-bold text-gray-500">Loading Product Details...</div>}>
      <AddProductForm />
    </Suspense>
  );
}

function AddProductForm() {
  const router = useRouter();
  const searchParams = useSearchParams() || { get: () => null };
  const editId = searchParams.get('id');
  const initialData = products.find(p => p.id === editId) || null;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    category: 'Gear',
    description: '',
    generatedLink: '' 
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name.en,
        price: initialData.price.toString(),
        stock: initialData.stock.toString(),
        category: initialData.category || 'Gear',
        description: initialData.description.en,
        generatedLink: initialData.image
      });
      setImagePreview(initialData.image);
    }
  }, [initialData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // --- Image Processing Logic ---
  const convertToWebP = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject('Canvas context not available');
            return;
          }
          ctx.drawImage(img, 0, 0);
          // Convert to WebP with 80% quality
          const webpData = canvas.toDataURL('image/webp', 0.8);
          resolve(webpData);
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  const uploadToServer = async (base64Image: string, originalName: string) => {
    setUploadStatus('uploading');
    try {
      const cleanName = originalName.split('.')[0].toLowerCase().replace(/[^a-z0-9]/g, '-') + '.webp';
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          image: base64Image,
          filename: cleanName
        }),
      });

      if (!response.ok) throw new Error('Upload failed');

      const data = await response.json();
      setFormData(prev => ({ ...prev, generatedLink: data.url }));
      setUploadStatus('success');
    } catch (error) {
      console.error(error);
      setUploadStatus('error');
      alert("Failed to upload image to server.");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsConverting(true);
      setUploadStatus('idle');
      try {
        // 1. Convert image to WebP Client-Side
        const webpDataUrl = await convertToWebP(file);
        
        // 2. Set Preview
        setImagePreview(webpDataUrl);
        
        // 3. Upload to Server (Self-Hosted)
        await uploadToServer(webpDataUrl, file.name);
        
      } catch (error) {
        console.error("Conversion failed", error);
        alert("Failed to process image.");
      } finally {
        setIsConverting(false);
      }
    }
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImagePreview(null);
    setFormData(prev => ({ ...prev, generatedLink: '' }));
    setUploadStatus('idle');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.generatedLink) {
      alert("Please wait for the image to finish uploading.");
      return;
    }

    setIsSubmitting(true);
    
    // In a real app, you send the whole object including the image URL to your database
    console.log('Submitting Product:', formData);
    
    setTimeout(() => {
      setIsSubmitting(false);
      alert(initialData ? 'Product updated successfully!' : 'Product saved successfully!');
      router.push('/admin/products');
    }, 1000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => router.push('/admin/products')} 
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors shadow-sm border border-gray-200"
          type="button"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black text-gray-900">{initialData ? 'Edit Product' : 'Add New Product'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <div className="space-y-6">
              <div className="flex items-center gap-2 text-pink-500 font-black text-lg mb-2">
                 <ShoppingBag />
                 Product Details
              </div>
              
              <InputGroup 
                label="Product Name" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Magical Prayer Mat" 
                focusColor="focus:border-pink-400" 
                required
              />
              
              <div className="grid grid-cols-2 gap-6">
                 <InputGroup 
                   label="Price (Orbs)" 
                   name="price"
                   value={formData.price}
                   onChange={handleInputChange}
                   placeholder="150" 
                   type="number" 
                   focusColor="focus:border-pink-400" 
                   required
                 />
                 <InputGroup 
                   label="Stock Qty" 
                   name="stock"
                   value={formData.stock}
                   onChange={handleInputChange}
                   placeholder="50" 
                   type="number" 
                   focusColor="focus:border-pink-400" 
                   required
                 />
              </div>
              
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Category</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none focus:border-pink-400 focus:bg-white transition-all font-bold text-gray-700 h-[52px]"
                >
                  <option value="Gear">Gear</option>
                  <option value="Books">Books</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Toys">Toys</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Description</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none focus:border-pink-400 focus:bg-white transition-all font-bold text-gray-700 min-h-[120px] resize-none"
                  placeholder="Describe the magical item..."
                  required
                />
              </div>
           </div>

           <div className="flex flex-col gap-8">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
              
              <div className="space-y-4">
                <div 
                  onClick={() => !isConverting && fileInputRef.current?.click()}
                  className={`
                    w-full aspect-square rounded-[2rem] border-2 border-dashed flex flex-col items-center justify-center p-8 cursor-pointer transition-all relative overflow-hidden group
                    ${imagePreview ? 'border-pink-300 bg-white' : 'border-pink-200 bg-pink-50 hover:bg-pink-100/50 hover:border-pink-300'}
                  `}
                >
                  {isConverting || uploadStatus === 'uploading' ? (
                    <div className="flex flex-col items-center text-pink-500 animate-pulse">
                      <Loader2 size={40} className="animate-spin mb-4" />
                      <p className="font-bold text-sm">
                        {isConverting ? 'Optimizing...' : 'Uploading...'}
                      </p>
                    </div>
                  ) : imagePreview ? (
                    <>
                      <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white">
                            <Upload size={32} />
                          </div>
                      </div>
                      <button 
                        onClick={removeImage}
                        className="absolute top-4 right-4 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors z-10"
                      >
                        <X size={20} />
                      </button>
                      
                      {/* Format Badge */}
                      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded-lg">
                        WEBP FORMAT
                      </div>

                      {/* Success Badge */}
                      {uploadStatus === 'success' && (
                        <div className="absolute top-4 left-4 bg-emerald-500/90 text-white p-2 rounded-full shadow-lg animate-in zoom-in">
                          <CheckCircle size={20} />
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="w-20 h-20 bg-white rounded-3xl shadow-lg flex items-center justify-center text-pink-400 mb-4 group-hover:scale-110 transition-transform">
                          <FileImage size={32} />
                      </div>
                      <p className="font-bold text-pink-400">Upload Product Image</p>
                      <p className="text-xs text-pink-300 mt-2 text-center">Auto-convert to WebP & Host Locally</p>
                    </>
                  )}
                </div>

                {/* Generated Link Display (Read-Only) */}
                <div className={`transition-all duration-500 ${formData.generatedLink ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                  <div className="flex items-center gap-2 mb-2 text-xs font-black uppercase tracking-widest text-emerald-500">
                    <LinkIcon size={14} />
                    Local Server Link
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-xs font-mono text-emerald-700 truncate select-all">
                    {formData.generatedLink}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-auto">
                <Button variant="outline" type="button" onClick={() => router.push('/admin/products')}>Cancel</Button>
                <Button 
                  variant="pink" 
                  type="submit" 
                  className="shadow-lg shadow-pink-200 min-w-[160px]"
                  disabled={isSubmitting || isConverting || uploadStatus === 'uploading' || !imagePreview}
                >
                  {isSubmitting ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>
                      <Save size={18} />
                      {initialData ? 'Update Product' : 'Save Product'}
                    </>
                  )}
                </Button>
              </div>
           </div>
        </div>
      </form>
    </div>
  );
}

const InputGroup = ({ label, placeholder, type = 'text', focusColor = 'focus:border-emerald-400', name, value, onChange, required }: any) => (
  <div className="space-y-2">
    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">{label}</label>
    <input 
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className={`w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none ${focusColor} focus:bg-white transition-all font-bold text-gray-700 placeholder:text-gray-300`}
    />
  </div>
);
