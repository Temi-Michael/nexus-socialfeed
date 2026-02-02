export default function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <div>
            <button {...props}>{children}</button>
        </div>
    )
}