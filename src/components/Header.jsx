import './Header.css';

const Header = () => {
  return (
    <div className='Header'>
      <nav>
        <ul className="navigation">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="/Brett_Hobbs_Resume.pdf" target="_blank" rel="noreferrer">Résumé</a></li>
        </ul>
      </nav>
    </div>
  )
}

export default Header
