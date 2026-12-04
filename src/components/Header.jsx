import CloudIcon from "./Cloud.png";


function Header(){
    return(
        <header className="header-sec">
        <div className="header-title">
         <img
          className='header-cloud'
           src={CloudIcon} 
           alt="cloudIcon" 
           height={50}
           />
         <h1 > Weather Dashboard </h1>
         </div>
        <p className="header-subtitle"> Check the weather in your city </p>
        </header>
    );
}

export default Header;