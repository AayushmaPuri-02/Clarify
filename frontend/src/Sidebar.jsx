import './Sidebar.css'

function Sidebar(){
    return (
        <>
        <section className="sidebar">
                {/* new chat button */}
                <button>
                    <img src="src/assets/blacklogo.png" alt="app logo"  className='logo'/>
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                {/* history */}
                <ul className="history">
                    <li>Thread1</li>
                    <li>Thread2</li>
                    <li>Thread3</li>
                </ul>
                {/*sign */}

                <div className="sign">
                    <p>By openAI &hearts;</p>
                </div>
        </section>
     
        </>
    )
}

export default Sidebar;