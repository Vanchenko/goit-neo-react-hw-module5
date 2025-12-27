import css from './ErrorMessage.module.css'

const ErrorMessage = ({message}) => {
    return (
        <p className={css.textError}>{message}</p>
    )
}

export default ErrorMessage;