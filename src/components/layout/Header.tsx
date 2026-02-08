const Header = () => {
    return (
        <>
            <header className="bg-cf-green w-full">
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <img
                        className="h-16 my-4"
                        src="/logoshoping.png"
                        alt="CF Logo"
                    />
                    <nav className="text-white from">
                        <a href="#">Shopping List</a>
                    </nav>
                </div>
            </header>
        </>

    )
}

export default Header;