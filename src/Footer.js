import './Footer.css'; 


function Footer({ taskCount, searchTerm, setSearchTerm }) {
  return (
    <footer className="footer">
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <span>{taskCount} task(s)</span>
    </footer>
  );
}

export default Footer;
