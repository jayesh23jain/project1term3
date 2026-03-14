import React from 'react';

const Header = ({ searchQuery, setSearchQuery }) => {
    return (
        <header className="header">
            <input type="text" className="search-bar" placeholder="Search for student by name or ID..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <div className="user-profile">
                <div className="avatar">JJ</div>
                <span>Jayesh Jain</span>
            </div>
        </header>
    );
};

export default Header;