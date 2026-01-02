import React from 'react';

const Input = ({
    label,
    error,
    className = '',
    ...props
}) => {
    return (
        <div className="form-group">
            {label && (
                <label className="label">
                    {label}
                </label>
            )}
            <input
                className={`input ${error ? 'input-error' : ''} ${className}`}
                {...props}
            />
            {error && (
                <p className="error-message">{error}</p>
            )}
        </div>
    );
};

export default Input;
