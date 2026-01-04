import { Routes, Route } from "react-router-dom";

function Footer({data}) {
    return (
        <>
            <footer className="site-footer">
                <div className="inner">
                    <div className="footer-left">
                        <p>© 2025 <strong>{ (data != null) ? data.company.name : "" }</strong>. All rights reserved.</p>
                    </div>
                    <div className="footer-right">
                        <p><strong>Address:</strong> { (data != null) ? data.footer.address : "" }</p>
                        <p><strong>Phone:</strong> { (data != null) ? data.footer.phone : "" }</p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer
