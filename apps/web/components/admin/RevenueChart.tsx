"use client";

export default function RevenueChart({ data }: { data?: any }) {
  return (
    <div>
      <h3 className="font-serif text-xl font-bold text-navy-900 mb-6">Revenue Overview</h3>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">This Week</span>
            <span className="font-medium">$45,200</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full">
            <div className="h-full bg-gold-500 rounded-full" style={{ width: "85%" }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Last Week</span>
            <span className="font-medium">$38,900</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full">
            <div className="h-full bg-navy-300 rounded-full" style={{ width: "70%" }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">This Month</span>
            <span className="font-medium">$184,500</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full">
            <div className="h-full bg-green-500 rounded-full" style={{ width: "92%" }} />
          </div>
        </div>
      </div>
      <div className="mt-8 p-4 bg-navy-50 rounded-lg">
        <p className="text-sm font-medium text-navy-900 mb-2">Monthly Target</p>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progress</span>
          <span>78%</span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-navy-900 rounded-full" style={{ width: "78%" }} />
        </div>
      </div>
    </div>
  );
}