import logoDdu from '../assets/logo_ddu.jpeg'

const Logo = () => {
    return (
        <div className="flex items-center gap-2">
            <img src={logoDdu} alt="Logo" className="w-[59px] h-auto" />
        </div>
    )
}

export default Logo;