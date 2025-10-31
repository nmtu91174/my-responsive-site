// src/pages/About.jsx
export default function About() {
    return (
        <div className="container py-5">
            <div className="row">  {/* 2 cột responsive */}
                <div className="col-md-6 mb-3">
                    <h2>Về Chúng Tôi</h2>
                    <p>Chúng tôi là công ty chuyên về web development với React và Bootstrap.</p>
                </div>
                <div className="col-md-6 mb-3">
                    <img src="https://via.placeholder.com/400x300" className="img-fluid rounded" alt="About Image" />  {/* Responsive image */}
                </div>
            </div>
        </div>
    );
}