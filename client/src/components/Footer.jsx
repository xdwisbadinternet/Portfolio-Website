import React from 'react';

class Footer extends React.Component {
    render() {
        return (
            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
            </footer>
        );
    }
}

export default Footer;