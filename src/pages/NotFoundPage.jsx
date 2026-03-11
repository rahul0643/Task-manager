// NotFoundPage.jsx
// Shown when user visits a route that doesn't exist (e.g. /xyz)

import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <h1>404</h1>
                <h2>Page Not Found</h2>
                <p>Oops! The page you are looking for does not exist.</p>
                <Link to="/dashboard" className="btn btn-primary">
                    Go to Dashboard
                </Link>
            </div>
        </div>
    );
}

export default NotFoundPage;
