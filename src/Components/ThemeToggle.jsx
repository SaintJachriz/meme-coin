import { useState, useEffect } from 'react'
import {Sun, Moon} from 'lucide-react'
export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false)

    useEffect(() => {
        const storedTheme = localStorage.getItem('Theme')
        if (storedTheme === 'dark') {
            setIsDarkMode(true)
            document.documentElement.classList.add('dark')
        } else {
            setIsDarkMode(false)
            // document.documentElement.classList.remove('dark')
        }
    }, [])

    function handleToggle() {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('Theme', 'Light')
            setIsDarkMode(false)
        } else {
            document.documentElement.classList.add('dark')
            localStorage.setItem('Theme', 'Dark')
            setIsDarkMode(true)
        }
    }
    return (
        <div className='absolute right-2 top-2 w-6'>
            <button onClick={handleToggle} className='cursor-pointer'>
                {isDarkMode ? (
                    <Sun size={24} className='text-yellow-300' />
                ) : (
                        <Moon size={24} className='text-blue-600' />
                )}
            </button>
        </div>
    )
}


