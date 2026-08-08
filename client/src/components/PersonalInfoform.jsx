import React from "react";

const PersonalInfoform = ({
  data,
  onChange,
  removeBackground,
  setRemoveBacground,
}) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900">
        Personal Information
      </h3>
      <p className="text-sm text-gray-600">
        Get started with the personal Information
      </p>
      <div className="flext items-center gap-2">
        <label>
          {data.image ? (
            <img
              src={
                typeof data.image === "string"
                  ? data.image
                  : URL.createObjectURL(data.image)
              }
              alt="user-image"
              className="w-16 h-16 rounded-full object-cover mt-5 ring ring-slate-300 hover : opacity-80"
            />
          ) : (
            <div></div>
          )}
        </label>
      </div>
    </div>
  );
};

export default PersonalInfoform;
