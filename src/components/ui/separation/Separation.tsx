import './Separation.css'

type SeparationType = {
    text: string;
}

const Separation = ({ text }: SeparationType) => {
    return (
        <span className="separation">
            {text}
        </span>
    )
}

export default Separation