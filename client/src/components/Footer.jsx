import React from 'react'

function Footer() {
    return (
        <footer className="bg-dark text-light py-4 mt-5">
            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <h5>📱 Phone Shop</h5>
                        <p className="mb-0">
                            Cửa hàng điện thoại uy tín với đầy đủ các thương hiệu hàng đầu
                        </p>
                    </div>
                    <div className="col-md-6 text-md-end">
                        <h6>Liên hệ</h6>
                        <p className="mb-0">
                            📧 Email: info@phoneshop.vn<br />
                            📞 Hotline: 1900-xxxx<br />
                            🏢 Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM
                        </p>
                    </div>
                </div>
                <hr className="my-3" />
                <div className="row">
                    <div className="col-12 text-center">
                        <p className="mb-0">
                            © 2024 Phone Shop. Được phát triển với React + Express + SQLite
                        </p>
                        <small className="text-muted">
                            Sử dụng Design Patterns: Singleton, Strategy, Decorator
                        </small>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer

