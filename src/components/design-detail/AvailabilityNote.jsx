const AvailabilityNote = () => {
    return (
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 border border-blue-100">
        <div className="flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <h4 className="font-semibold text-[#222] text-sm">Availability Note</h4>
            <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">
              If no tailor is available in your area, we expand the search radius by 5km and notify you immediately.
            </p>
          </div>
        </div>
      </div>
    );
  };
  
  export default AvailabilityNote;