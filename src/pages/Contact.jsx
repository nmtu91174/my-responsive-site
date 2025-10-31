// src/pages/Contact.jsx
export default function Contact() {
    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">  {/* Center form */}
                    <h2>Liên Hệ</h2>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Tên</label>
                            <input type="text" className="form-control" id="name" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input type="email" className="form-control" id="email" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="message" className="form-label">Nội Dung</label>
                            <textarea className="form-control" id="message" rows="3"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Gửi</button>
                    </form>
                </div>
            </div>
        </div>
    );
}