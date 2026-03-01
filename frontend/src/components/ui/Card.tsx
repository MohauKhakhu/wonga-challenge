import React from 'react';

export const Card = ({ className = '', children }: { className?: string; children: React.ReactNode }) => {
    return (
        <div className={`rounded-xl border border-gray-800 bg-gray-900/50 backdrop-blur-xl shadow-2xl p-6 ${className}`}>
            {children}
        </div>
    );
};
