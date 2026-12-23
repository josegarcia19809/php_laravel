import React from "react";

export default function InputError({children}: { children: React.ReactNode }) {
    return (
        <p className="mt-1 text-sm font-medium leading-5 text-red-700">{children}</p>
    )
}
