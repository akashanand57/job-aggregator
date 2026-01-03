import { useState } from "react";


export const useLocalStorage = (key, initial) => {
const [value, setValue] = useState(() => {
return JSON.parse(localStorage.getItem(key)) || initial;
});


const setStored = val => {
localStorage.setItem(key, JSON.stringify(val));
setValue(val);
};


return [value, setStored];
};