import { useThemeStore } from "./store/themeStore";


function ThemeButton(){

const {
    theme,
    changeTheme
} = useThemeStore();


return (

<button onClick={changeTheme}>

{
theme === "light"
?
"🌙 Switch to Dark"
:
"☀️ Switch to Light"
}

</button>

)

}


export default ThemeButton;