// import { Config } from "tailwindcss"
// import { colord, extend } from 'colord'
// import mixPlugin from 'colord/plugins/mix'
// extend([mixPlugin])

// const generateDarkenColorFrom = (input: string, percentage = 0.07): string =>
//     colord(input).darken(percentage).toHex()
// const generateForegroundColorFrom = (input: string, percentage = 0.8): string =>
//     colord(input).mix(colord(input).isDark() ? "white" : "dark", percentage).toHex()

// export const tailwindColors: { [key: string]: string } = {
//     current: "currentColor",
//     transparent: "transparent",
//     white: "#FFFFFF",
//     primary: "#4F46E5",
//     "primary-content": "#FFFFFF",
//     "primary-focus": generateDarkenColorFrom("#4F46E5"),
//     emerald: "#10B981",
//     "emerald-content": "#FFFFFF",
//     "emerald-focus": generateDarkenColorFrom("#10B981"),
//     gray: "#64748B",
//     "gray-content": "#FFFFFF",
//     "gray-focus": generateDarkenColorFrom("#64748B"),
//     slate: "#1E293B",
//     "slate-content": "#FFFFFF",
//     "slate-focus": generateDarkenColorFrom("#1E293B"),
//     "base-100": "#F9FAFB",
//     "base-200": "#FFFFFF",
//     "base-300": "#E5E7EB",
//     "base-content": "#1E293B",
    
//     info: "#3abff8",
//     "info-content": generateForegroundColorFrom("#3abff8"),
//     success: "#36d399",
//     "success-content": generateForegroundColorFrom("#36d399"),
//     warning: "#fbbd23",
//     "warning-content": generateForegroundColorFrom("#fbbd23"),
//     error: "#f87272",
//     "error-content": generateForegroundColorFrom("#f87272"),
// };


// const config: Config = {
//     content: [
//         "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
//     ],
//     theme: {
//         extend: {
//             colors: tailwindColors
//         }
//     },
//     darkMode: "class",
//     plugins: []
// }

// export default config