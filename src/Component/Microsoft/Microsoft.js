import React from 'react'
// import { FaFacebookF } from "react-icons/fa";
// import { FaXTwitter } from "react-icons/fa6";
// import { FaLinkedin } from "react-icons/fa";
function Microsoft() {
    return (
        <div className='container-fluid impact'>

            <div className="d-flex align-items-center">
                <span className="me-2">Follow Microsoft</span>
                <a
                    href="https://www.facebook.com/Microsoft"
                    className="me-2 text-dark"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Facebook 2x?scl=1" data-src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Facebook 2x?scl=1" alt="Facebook" title="Facebook" width="32" height="32" />
                </a>
                <a
                    href="https://twitter.com/microsoft"
                    className="me-2 text-dark"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                      <img src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/icon-MSCOM-X-64x64?scl=1" data-src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/icon-MSCOM-X-64x64?scl=1" alt="X" title="X" width="32" height="32" />
                </a>
                <a
                    href="https://www.linkedin.com/company/microsoft"
                    className="text-dark"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                     <img src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Linkedin 2x?scl=1" data-src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Linkedin 2x?scl=1" alt="LinkedIn" title="LinkedIn" width="32" height="32" />
                </a>
            </div>
        </div>
    )
}

export default Microsoft
