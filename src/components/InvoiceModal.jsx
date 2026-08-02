import { HiX, HiDownload, HiShare } from "react-icons/hi";

const InvoiceModal = ({ isOpen, onClose, order }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition z-10"
        >
          <HiX size={24} />
        </button>

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A]">SilaiConnect</h2>
              <p className="text-sm text-gray-500">Tax Invoice</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-[#1A1A1A]">Invoice No.</p>
              <p className="text-sm text-gray-600">{order?.invoiceNo || "INV-2024-001"}</p>
              <p className="text-sm text-gray-500 mt-1">Date: {order?.date || "May 18, 2026"}</p>
            </div>
          </div>

          {/* Billed To */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Billed To</p>
              <p className="text-sm font-medium text-[#1A1A1A] mt-1">Priya Sharma</p>
              <p className="text-sm text-gray-600">42, Indiranagar, Bangalore</p>
              <p className="text-sm text-gray-600">priya@gmail.com</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Service By</p>
              <p className="text-sm font-medium text-[#1A1A1A] mt-1">{order?.tailor || "Anjali Tailors"}</p>
              <p className="text-sm text-gray-600">Bangalore, Karnataka</p>
            </div>
          </div>

          {/* Invoice Items */}
          <div className="mb-6">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider py-2">Description</th>
                  <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider py-2">Qty</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 text-sm text-[#1A1A1A]">{order?.name || "Designer Blouse with Pearl Work"}</td>
                  <td className="py-3 text-sm text-center text-[#1A1A1A]">1</td>
                  <td className="py-3 text-sm text-right text-[#1A1A1A]">₹{order?.price?.replace('₹', '') || "1,200"}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 text-sm text-[#1A1A1A]">Fabric Pickup & Delivery</td>
                  <td className="py-3 text-sm text-center text-[#1A1A1A]">1</td>
                  <td className="py-3 text-sm text-right text-[#1A1A1A]">₹150</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="border-t border-gray-200 pt-4 mb-6">
            <div className="flex justify-between text-sm py-1">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">₹1,350</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span className="text-gray-600">GST (18%)</span>
              <span className="font-medium">₹68</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span className="text-gray-600">Platform Fee</span>
              <span className="font-medium">₹20</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200 mt-2">
              <span>Total Paid</span>
              <span className="text-[#7C3AED]">₹{order?.price?.replace('₹', '') || "1,200"}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1 text-right">Paid via UPI on {order?.date || "May 18, 2026"}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#7C3AED] text-white rounded-xl font-semibold hover:bg-[#6D28D9] transition">
              <HiDownload size={18} /> Download PDF
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl font-semibold text-[#1A1A1A] hover:bg-gray-50 transition">
              <HiShare size={18} /> Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;