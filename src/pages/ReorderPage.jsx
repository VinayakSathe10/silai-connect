import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { HiArrowLeft, HiMinus, HiPlus, HiTrash, HiCheck, HiClock } from "react-icons/hi";

const ReorderPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order || {};

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Elegant Boat Neck Blouse",
      designer: "Anjali Tailors",
      category: "Formal",
      fabric: "Brocade",
      price: 1050,
      basePrice: 950,
      quantity: 1,
      fabricAddon: 100
    },
    {
      id: 2,
      name: "Puff Sleeve Party Blouse",
      designer: "Priya Fashions",
      category: "Casual",
      fabric: "Silk",
      price: 850,
      basePrice: 850,
      quantity: 1,
      fabricAddon: 0
    }
  ]);

  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState("home");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("razorpay");

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const porterFee = cartItems.length * 49;
  const deliveryFee = 99;
  const gst = Math.round((subtotal + porterFee) * 0.05);
  const discount = couponApplied ? 100 : 0;
  const total = subtotal + porterFee + deliveryFee + gst - discount;

  const updateQuantity = (id, change) => {
    setCartItems(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === "SILAI10") {
      setCouponApplied(true);
    }
  };

  const handlePlaceOrder = () => {
    alert("Order placed successfully!");
    navigate("/orders");
  };

  const steps = [
    { id: 1, label: "Cart", icon: "🛒" },
    { id: 2, label: "Address", icon: "📍" },
    { id: 3, label: "Schedule", icon: "📅" },
    { id: 4, label: "Payment", icon: "💳" }
  ];

  const renderStepContent = () => {
    switch(currentStep) {
      case 1:
        return renderCartStep();
      case 2:
        return renderAddressStep();
      case 3:
        return renderScheduleStep();
      case 4:
        return renderPaymentStep();
      default:
        return null;
    }
  };

  const renderCartStep = () => (
    <div className="space-y-4">
      {cartItems.map((item) => (
        <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-[#1A1A1A]">{item.name}</h4>
              <p className="text-sm text-gray-500">by {item.designer}</p>
              <div className="flex flex-wrap gap-2 mt-1">
                <span className="text-xs bg-[#F3E8FF] text-[#7C3AED] px-2 py-0.5 rounded-full">
                  {item.category}
                </span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                  {item.fabric}
                </span>
                {item.fabricAddon > 0 && (
                  <span className="text-xs text-orange-500">+₹{item.fabricAddon} fabric</span>
                )}
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-[#7C3AED]">₹{item.price * item.quantity}</p>
              <p className="text-xs text-gray-400">Base ₹{item.basePrice}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => updateQuantity(item.id, -1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
              >
                <HiMinus size={14} />
              </button>
              <span className="font-medium w-8 text-center">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, 1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
              >
                <HiPlus size={14} />
              </button>
            </div>
            <button 
              onClick={() => removeItem(item.id)}
              className="text-red-500 hover:text-red-700 transition"
            >
              <HiTrash size={18} />
            </button>
          </div>
        </div>
      ))}

      {/* Coupon Section */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex-1 w-full">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Have a coupon? SILAI10"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#7C3AED] text-sm w-full"
                disabled={couponApplied}
              />
              <button
                onClick={handleApplyCoupon}
                disabled={couponApplied}
                className={`px-4 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap transition ${
                  couponApplied 
                    ? 'bg-green-500 text-white' 
                    : 'bg-[#7C3AED] text-white hover:bg-[#6D28D9]'
                }`}
              >
                {couponApplied ? 'Applied ✓' : 'Apply'}
              </button>
            </div>
          </div>
        </div>
        {!couponApplied && (
          <p className="text-xs text-gray-400 mt-2">Try: SILAI10 for ₹100 off</p>
        )}
        {couponApplied && (
          <p className="text-xs text-green-600 mt-2">✅ Coupon applied! ₹100 off</p>
        )}
      </div>
    </div>
  );

  const renderAddressStep = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-[#1A1A1A] text-sm mb-3">Select Address</h3>
        <div className="space-y-3">
          <div 
            className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition ${
              selectedAddress === 'home' 
                ? 'border-[#7C3AED] bg-[#F3E8FF]' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedAddress('home')}
          >
            <input 
              type="radio" 
              checked={selectedAddress === 'home'} 
              onChange={() => setSelectedAddress('home')}
              className="accent-[#7C3AED]"
            />
            <div className="flex-1">
              <p className="font-medium text-[#1A1A1A] text-sm">Home</p>
              <p className="text-xs text-gray-500">42, Indiranagar, Bangalore - 560038</p>
            </div>
            <span className="text-sm">🏠</span>
          </div>
          <div 
            className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition ${
              selectedAddress === 'work' 
                ? 'border-[#7C3AED] bg-[#F3E8FF]' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedAddress('work')}
          >
            <input 
              type="radio" 
              checked={selectedAddress === 'work'} 
              onChange={() => setSelectedAddress('work')}
              className="accent-[#7C3AED]"
            />
            <div className="flex-1">
              <p className="font-medium text-[#1A1A1A] text-sm">Work</p>
              <p className="text-xs text-gray-500">Office, MG Road, Bangalore - 560001</p>
            </div>
            <span className="text-sm">🏢</span>
          </div>
          <button className="w-full py-2.5 border-2 border-dashed border-[#7C3AED] rounded-xl text-[#7C3AED] font-medium text-sm hover:bg-[#F3E8FF] transition">
            + Add New Address
          </button>
        </div>
      </div>
    </div>
  );

  const renderScheduleStep = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-[#1A1A1A] text-sm mb-3">Schedule Delivery</h3>
        
        {/* Date Selection */}
        <div className="mb-4">
          <label className="text-xs font-medium text-gray-500 block mb-2">Select Date</label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {["Today", "Tomorrow", "Aug 5", "Aug 6", "Aug 7", "Aug 8"].map((date) => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`py-2 px-3 rounded-xl text-sm font-medium transition ${
                  selectedDate === date
                    ? 'bg-[#7C3AED] text-white'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {date}
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        <div>
          <label className="text-xs font-medium text-gray-500 block mb-2">Select Time</label>
          <div className="grid grid-cols-3 gap-2">
            {["9-11 AM", "11-1 PM", "1-3 PM", "3-5 PM", "5-7 PM", "7-9 PM"].map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-2 px-3 rounded-xl text-sm font-medium transition ${
                  selectedTime === time
                    ? 'bg-[#7C3AED] text-white'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 p-3 bg-[#F3E8FF] rounded-xl flex items-start gap-2">
          <HiClock className="text-[#7C3AED] mt-0.5" />
          <div>
            <p className="text-xs font-medium text-[#1A1A1A]">Express Delivery Available</p>
            <p className="text-xs text-gray-500">Get your order in 2-3 days with express delivery</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPaymentStep = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-[#1A1A1A] text-sm mb-3">Payment Method</h3>
        
        <div className="space-y-3">
          <div 
            className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition ${
              paymentMethod === 'razorpay' 
                ? 'border-[#7C3AED] bg-[#F3E8FF]' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setPaymentMethod('razorpay')}
          >
            <input 
              type="radio" 
              checked={paymentMethod === 'razorpay'} 
              onChange={() => setPaymentMethod('razorpay')}
              className="accent-[#7C3AED]"
            />
            <div className="flex-1">
              <p className="font-medium text-[#1A1A1A] text-sm">Razorpay</p>
              <p className="text-xs text-gray-500">UPI, Credit/Debit Card, Net Banking</p>
            </div>
            <img src="https://razorpay.com/favicon.png" alt="Razorpay" className="h-6" />
          </div>

          <div 
            className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition ${
              paymentMethod === 'cod' 
                ? 'border-[#7C3AED] bg-[#F3E8FF]' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setPaymentMethod('cod')}
          >
            <input 
              type="radio" 
              checked={paymentMethod === 'cod'} 
              onChange={() => setPaymentMethod('cod')}
              className="accent-[#7C3AED]"
            />
            <div className="flex-1">
              <p className="font-medium text-[#1A1A1A] text-sm">Cash on Delivery</p>
              <p className="text-xs text-gray-500">Pay when you receive</p>
            </div>
            <span className="text-xl">💵</span>
          </div>
        </div>

        <div className="mt-4 p-3 bg-green-50 rounded-xl border border-green-200">
          <p className="text-xs text-green-600 flex items-center gap-2">
            <HiCheck size={16} /> Secure payment via Razorpay · PCI-DSS compliant
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF6FB]">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#FAF6FB] shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate(-1)} 
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <HiArrowLeft size={20} />
            </button>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1A1A1A]">Checkout</h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Steps Progress */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <button
                onClick={() => setCurrentStep(step.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
                  currentStep === step.id
                    ? 'bg-[#7C3AED] text-white'
                    : currentStep > step.id
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                <span>{step.icon}</span>
                <span className="hidden sm:inline">{step.label}</span>
                {currentStep > step.id && <HiCheck size={14} />}
              </button>
              {index < steps.length - 1 && (
                <div className={`w-8 sm:w-16 h-0.5 mx-2 ${
                  currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Steps Content */}
          <div className="lg:col-span-2">
            {renderStepContent()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                className={`px-6 py-2.5 rounded-xl font-medium transition ${
                  currentStep === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                disabled={currentStep === 1}
              >
                Back
              </button>
              <button
                onClick={() => {
                  if (currentStep === 4) {
                    handlePlaceOrder();
                  } else {
                    setCurrentStep(currentStep + 1);
                  }
                }}
                className="px-6 py-2.5 bg-[#7C3AED] text-white rounded-xl font-medium hover:bg-[#6D28D9] transition"
              >
                {currentStep === 4 ? 'Place Order' : 'Continue'}
              </button>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-[#1A1A1A] text-lg mb-4">Order Summary</h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal ({cartItems.length} items)</span>
                    <span className="font-medium">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Porter fee (×{cartItems.length})</span>
                    <span className="font-medium">₹{porterFee}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Express</span>
                    <span className="font-medium">+₹{deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">GST (5%)</span>
                    <span className="font-medium">₹{gst}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200">
                    <span>Total</span>
                    <span className="text-[#7C3AED]">₹{total}</span>
                  </div>
                </div>
                
                <p className="text-xs text-gray-400 mt-2">Payment via Razorpay · PCI-DSS compliant</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReorderPage;