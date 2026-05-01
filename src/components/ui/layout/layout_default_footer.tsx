export default function LayoutDefaultFooter() {

    return (
        <footer className='layout-footer'>
            <div className='content_limitW'>
            <div className="content">
                    <div className='content_l contact'>
                            <svg className='mfx_logo'>
                                <use href='/img/mfx_logo.svg' />
                            </svg>
                    </div>
                    
                    <div className='content_r site_map'>
                        <ul>
                            <li>Link 1</li>
                            <li>Link 2</li>
                            <li>Link 3</li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
        
    )
}