const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <>
            <footer className="bg-cf-dark-blue text-white">
                <div className="container mx-auto py-8 text-center">
                    &copy; {currentYear} Shopping List,All rights reserved.
                </div>
            </footer>
        </>
    )
}
export default Footer;