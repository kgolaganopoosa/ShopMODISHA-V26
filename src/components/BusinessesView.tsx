import React, { useState } from 'react';
import { Building2, Check, ExternalLink, PackagePlus, ShoppingCart, Truck, Upload } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const BusinessesView: React.FC = () => {
  const { state, currentUser, addProduct, placeOrder, setActiveSection } = usePlatform();

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodImage, setProdImage] = useState('');
  const [deliveryAvailable, setDeliveryAvailable] = useState(true);
  const [deliveryFee, setDeliveryFee] = useState('50');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [selectedBizFilter, setSelectedBizFilter] = useState<string>('all');
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);

  const businesses = state.accounts.filter((a) => a.role === 'business' && a.status === 'approved');
  const myProductCount = currentUser
    ? state.products.filter((p) => p.businessId === currentUser.id).length
    : 0;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProdImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || !prodPrice || !prodImage.trim()) {
      setFeedback('Every product requires a picture, a name, and a price.');
      return;
    }
    const res = addProduct({
      name: prodName.trim(),
      price: Math.max(1, Number(prodPrice)),
      image: prodImage.trim(),
      deliveryAvailable,
      deliveryFee: deliveryAvailable ? Math.max(0, Number(deliveryFee) || 0) : 0,
    });
    setFeedback(res.message);
    if (res.ok) {
      setProdName('');
      setProdPrice('');
      setProdImage('');
      setDeliveryFee('50');
      setShowAddProduct(false);
    }
  };

  const handleOrder = (productId: string, deliveryRequested: boolean) => {
    if (!currentUser) {
      setActiveSection('profile');
      return;
    }
    placeOrder(productId, 1, deliveryRequested);
    setOrderConfirmedId(productId);
    setTimeout(() => setOrderConfirmedId(null), 2500);
  };

  const visibleProducts = state.products.filter(
    (p) => selectedBizFilter === 'all' || p.businessId === selectedBizFilter
  );

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-neutral-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
            Shop MODISHA · Business Directory
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
            Businesses, Side Hustles &amp; Products
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Register businesses, organisations, or side hustles and list up to 30 products with delivery options.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {currentUser?.role === 'business' ? (
            <button
              type="button"
              onClick={() => setShowAddProduct((v) => !v)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 whitespace-nowrap cursor-pointer"
            >
              <PackagePlus className="h-4 w-4 text-lime-400" />
              <span>Add Product ({myProductCount}/30)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveSection('profile')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-lime-400 hover:bg-neutral-800 whitespace-nowrap cursor-pointer"
            >
              <Building2 className="h-4 w-4" />
              <span>Register a Business Account</span>
            </button>
          )}
        </div>
      </div>

      {/* BizPortal / CIPC Registration Callout */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-900 bg-neutral-950 p-6 text-white sm:flex-row sm:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-400">
            Official Company Registration
          </p>
          <h2 className="mt-1 font-display text-xl font-bold">
            Register Your South African Company via BizPortal / CIPC
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
            Formalise your side hustle, Pty (Ltd), or organisation through the Companies and Intellectual Property Commission (CIPC) BizPortal to obtain your company registration number, tax number, B-BBEE certificate, and business bank account.
          </p>
        </div>
        <a
          href="https://bizportal.gov.za/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 whitespace-nowrap shrink-0"
        >
          <span>Open BizPortal / CIPC</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {feedback && (
        <div className="rounded-xl border border-lime-500 bg-lime-50 px-4 py-3 text-xs font-semibold text-neutral-950">
          {feedback}
        </div>
      )}

      {/* Add Product Form (up to 30 products per business) */}
      {showAddProduct && currentUser?.role === 'business' && (
        <form
          onSubmit={handleAddProduct}
          className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-neutral-950">
              Add Store Product ({myProductCount} of 30 used)
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Product Name</label>
              <input
                type="text"
                required
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                placeholder="e.g., Handcrafted Leather Tote"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700">Price (ZAR)</label>
              <input
                type="number"
                min="1"
                step="0.5"
                required
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
                placeholder="450"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-neutral-700">
                Product Picture (Upload or Image Path)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-100">
                  <Upload className="h-4 w-4" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                <input
                  type="text"
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  placeholder="Or paste image URL"
                  className="flex-1 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-xs focus:border-neutral-950 focus:outline-none"
                />
              </div>
              {prodImage && (
                <img
                  src={prodImage}
                  alt="Preview"
                  className="mt-2 h-20 w-24 rounded-lg object-cover border border-neutral-200"
                />
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-700">
                  Delivery Available?
                </label>
                <div className="mt-1.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryAvailable(true)}
                    className={`flex-1 rounded-xl py-2 text-xs font-semibold cursor-pointer ${
                      deliveryAvailable
                        ? 'bg-neutral-950 text-lime-400'
                        : 'border border-neutral-300 bg-white text-neutral-700'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryAvailable(false)}
                    className={`flex-1 rounded-xl py-2 text-xs font-semibold cursor-pointer ${
                      !deliveryAvailable
                        ? 'bg-neutral-950 text-lime-400'
                        : 'border border-neutral-300 bg-white text-neutral-700'
                    }`}
                  >
                    No (Collection Only)
                  </button>
                </div>
              </div>

              {deliveryAvailable && (
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">
                    Delivery Fee (ZAR)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={deliveryFee}
                    onChange={(e) => setDeliveryFee(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 font-mono text-sm focus:border-neutral-950 focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddProduct(false)}
              className="rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-lime-400 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
            >
              Save Product
            </button>
          </div>
        </form>
      )}

      {/* Registered Businesses Strip */}
      <div>
        <h2 className="font-display text-lg font-bold text-neutral-950">
          Registered Businesses ({businesses.length})
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedBizFilter('all')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
              selectedBizFilter === 'all'
                ? 'bg-neutral-950 text-lime-400'
                : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950'
            }`}
          >
            All Storefronts
          </button>
          {businesses.map((biz) => (
            <button
              key={biz.id}
              type="button"
              onClick={() => setSelectedBizFilter(biz.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
                selectedBizFilter === biz.id
                  ? 'bg-neutral-950 text-lime-400'
                  : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950'
              }`}
            >
              {biz.businessName || biz.fullName}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {businesses
            .filter((b) => selectedBizFilter === 'all' || b.id === selectedBizFilter)
            .map((biz) => (
              <div
                key={biz.id}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-neutral-950">
                      {biz.businessName || biz.fullName}
                    </h3>
                    <p className="text-xs text-neutral-600">
                      {biz.industry} · Est. {biz.startYear || '2024'}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-neutral-500">
                    Reg: {biz.regNumber || 'N/A'}
                  </span>
                </div>
                <div className="mt-3 space-y-1 text-xs text-neutral-600">
                  <p>Hours: {biz.openingHours || 'Mon–Sat 08:00–17:00'}</p>
                  <p>Founders / Managers: {biz.foundersManagers || biz.fullName}</p>
                  <p>Address: {biz.businessAddress || biz.address}</p>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Products Grid */}
      <div>
        <h2 className="font-display text-lg font-bold text-neutral-950">
          Marketplace Products ({visibleProducts.length})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((prod) => (
            <div
              key={prod.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white"
            >
              <div>
                <div className="aspect-[4/3] bg-neutral-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-neutral-500">{prod.businessName}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-neutral-950">
                    {prod.name}
                  </h3>
                  <p className="mt-2 font-mono text-lg font-extrabold text-neutral-950 tabular-nums">
                    R{prod.price.toFixed(2)}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-neutral-600">
                    <Truck className="h-3.5 w-3.5 text-neutral-500" />
                    {prod.deliveryAvailable ? (
                      <span>Delivery available · R{prod.deliveryFee.toFixed(2)}</span>
                    ) : (
                      <span>Collection only</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-100 p-4">
                <button
                  type="button"
                  onClick={() => handleOrder(prod.id, prod.deliveryAvailable)}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                >
                  {orderConfirmedId === prod.id ? (
                    <>
                      <Check className="h-4 w-4 text-lime-400" />
                      <span className="text-lime-400">Order Placed!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4 w-4 text-lime-400" />
                      <span>
                        Order Now (R
                        {(prod.price + (prod.deliveryAvailable ? prod.deliveryFee : 0)).toFixed(2)})
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
