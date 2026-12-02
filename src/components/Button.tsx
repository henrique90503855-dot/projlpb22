import '../styles/buttons.css'

interface IButtonProps {
  text: string
  secondary?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

export default function Button({ text, secondary, type = 'button', disabled, onClick }: IButtonProps) {
  return (
    <button
      className={secondary ? 'btn-secondary' : 'btn-primary'}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
    </button>
  )
}
