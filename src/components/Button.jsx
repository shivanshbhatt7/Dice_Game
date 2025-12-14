import style from './Button.module.css'
const Button = (props) => {
  return (
    <button onClick={props.onClick} className={props.isOutline ? style.outline_btn : style.primary_btn}>
        {props.text}
        {props.icon}
    </button>
  )
}

export default Button;