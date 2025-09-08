'use client'
import { InputProvider, useInput } from "../shared/input/context"
import Input from "../shared/input/Input";

export default function Search() {

    const { input } = useInput();

    return (
            <div>
                <Input  />
                <p>Resultado input {input}</p>
            </div>
    )
};
