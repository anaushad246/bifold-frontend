import React from 'react';
import PropTypes from 'prop-types';
import { Loader2 } from 'lucide-react';

const Loader = ({ size = 'md', className = '' }) => {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
    };

    return (
        <div className={`flex justify-center items-center ${className}`}>
            <Loader2 className={`${sizes[size]} animate-spin text-blue-600`} />
        </div>
    );
};

Loader.propTypes = {
    size: PropTypes.oneOf(['sm', 'md', 'lg']),
    className: PropTypes.string,
};

export default Loader;
