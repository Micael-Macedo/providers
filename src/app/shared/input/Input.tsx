'use client'

import { useInput } from "./context"

export default function Input() {
    const { input, changeInput } = useInput();

    const handleInputChange = (input: string) => {
        changeInput(input);
    }

    return <input className="border border-gray-600" onChange={(event) => handleInputChange(event?.target.value)} value={input} />
};
