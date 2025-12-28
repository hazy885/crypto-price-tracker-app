import React from "react";

export default function Loader() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-dark-border">
            <th className="py-3 px-4 w-12" />
            <th className="py-3 px-4 w-12" />
            <th className="py-3 px-4 text-left" />
            <th className="py-3 px-4" />
            <th className="py-3 px-4" />
            <th className="py-3 px-4 hidden lg:table-cell" />
            <th className="py-3 px-4 hidden lg:table-cell" />
            <th className="py-3 px-4 hidden md:table-cell w-32" />
          </tr>
        </thead>
        <tbody>
          {[...Array(10)].map((_, i) => (
            <tr key={i} className="border-b border-dark-border/50 animate-pulse">
              <td className="py-4 px-4">
                <div className="w-4 h-4 bg-dark-border rounded" />
              </td>
              <td className="py-4 px-4">
                <div className="w-4 h-4 bg-dark-border rounded" />
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-dark-border rounded-full" />
                  <div className="space-y-2">
                    <div className="w-24 h-4 bg-dark-border rounded" />
                    <div className="w-12 h-3 bg-dark-border rounded" />
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <div className="w-20 h-4 bg-dark-border rounded ml-auto" />
              </td>
              <td className="py-4 px-4">
                <div className="w-16 h-4 bg-dark-border rounded ml-auto" />
              </td>
              <td className="py-4 px-4 hidden lg:table-cell">
                <div className="w-20 h-4 bg-dark-border rounded ml-auto" />
              </td>
              <td className="py-4 px-4 hidden lg:table-cell">
                <div className="w-20 h-4 bg-dark-border rounded ml-auto" />
              </td>
              <td className="py-4 px-4 hidden md:table-cell">
                <div className="w-24 h-8 bg-dark-border rounded ml-auto" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
